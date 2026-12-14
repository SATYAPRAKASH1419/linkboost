import { revalidatePath } from "next/cache";
import { createClient } from "@/server/db/server";
import { createSupabaseAdminClient } from "@/server/db/admin";
import {
  CURRENT_PAGE_SCHEMA_VERSION,
  migratePageConfig,
  type SavedPageConfig,
} from "@/lib/publicPageConfig";
import type { SaveEditorPageInput } from "@/server/validators/editor";

export interface SaveEditorResult {
  ok: true;
  mode: "draft" | "publish";
  versionNumber?: number;
  versionId?: string | null;
  publishedAt?: string;
}

export interface SaveEditorError {
  ok: false;
  status: number;
  code: string;
  message: string;
}

export async function saveOrPublishPageConfig(
  input: SaveEditorPageInput,
): Promise<SaveEditorResult | SaveEditorError> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      ok: false,
      status: 401,
      code: "UNAUTHORIZED",
      message: "You must be signed in to save your page.",
    };
  }

  const normalized = migratePageConfig(input.pageConfig);
  if (!normalized) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_PAGE_CONFIG",
      message: "Invalid pageConfig payload.",
    };
  }

  const schemaVersion =
    typeof normalized.schemaVersion === "number"
      ? normalized.schemaVersion
      : CURRENT_PAGE_SCHEMA_VERSION;
  const now = new Date().toISOString();

  // Fetch username so we can revalidate /[username] on publish
  const { data: profileRow } = await supabase
    .from("profiles")
    .select("username")
    .eq("id", user.id)
    .maybeSingle();

  const username =
    typeof profileRow?.username === "string"
      ? profileRow.username
      : typeof user.user_metadata?.username === "string"
        ? user.user_metadata.username
        : "";

  if (input.mode === "draft") {
    const { error: draftError } = await supabase
      .from("profiles")
      .update({
        draft_config: normalized as Partial<SavedPageConfig>,
        schema_version: schemaVersion,
        updated_at: now,
      })
      .eq("id", user.id);

    if (draftError) {
      return {
        ok: false,
        status: 500,
        code: "DB_ERROR",
        message: draftError.message,
      };
    }

    return { ok: true, mode: "draft" };
  }

  // Publish mode: insert immutable snapshot into page_versions, then update profiles
  const adminOrUserClient = createSupabaseAdminClient() ?? supabase;
  let versionId: string | null = null;
  let nextVersionNumber = 1;

  const { data: latestVersion } = await adminOrUserClient
    .from("page_versions")
    .select("version_number")
    .eq("profile_id", user.id)
    .order("version_number", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (latestVersion && typeof latestVersion.version_number === "number") {
    nextVersionNumber = latestVersion.version_number + 1;
  }

  const { data: insertedVersion, error: versionError } = await adminOrUserClient
    .from("page_versions")
    .insert({
      profile_id: user.id,
      version_number: nextVersionNumber,
      schema_version: schemaVersion,
      config_snapshot: normalized,
      source: "creator_publish",
      created_by: user.id,
      note: input.note ?? null,
    })
    .select("id, version_number")
    .maybeSingle();

  if (!versionError && insertedVersion) {
    versionId = insertedVersion.id as string;
  } else if (versionError) {
    console.warn("Could not record page_versions row:", versionError.message);
  }

  const headerBio = normalized.headerBio as
    | { displayName?: string; bio?: string }
    | undefined;

  const updatePayload: Record<string, unknown> = {
    page_config: normalized,
    draft_config: normalized,
    schema_version: schemaVersion,
    published_at: now,
    updated_at: now,
  };

  if (versionId) {
    updatePayload.active_version_id = versionId;
  }
  if (typeof headerBio?.displayName === "string") {
    updatePayload.display_name = headerBio.displayName;
  }
  if (typeof headerBio?.bio === "string") {
    updatePayload.bio = headerBio.bio;
  }

  const { error: updateError } = await supabase
    .from("profiles")
    .update(updatePayload)
    .eq("id", user.id);

  // Graceful fallback if DB doesn't have draft_config / active_version_id yet
  if (updateError && updateError.message?.includes("schema cache")) {
    const fallbackRes = await supabase
      .from("profiles")
      .update({
        page_config: normalized,
        updated_at: now,
      })
      .eq("id", user.id);

    if (fallbackRes.error) {
      return {
        ok: false,
        status: 500,
        code: "DB_ERROR",
        message: fallbackRes.error.message,
      };
    }
  } else if (updateError) {
    return {
      ok: false,
      status: 500,
      code: "DB_ERROR",
      message: updateError.message,
    };
  }

  if (username) {
    revalidatePath(`/${username}`);
  }

  return {
    ok: true,
    mode: "publish",
    versionNumber: nextVersionNumber,
    versionId,
    publishedAt: now,
  };
}
