import { revalidatePath } from "next/cache";
import { apiError, apiOk, parseJsonBody } from "@/lib/http";
import {
  logAdminAction,
  requireAdminApi,
} from "@/server/services/adminService";
import { rollbackPageSchema } from "@/server/validators/editor";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { admin, supabaseAdmin } = auth;

  const bodyResult = await parseJsonBody(
    request,
    rollbackPageSchema,
    "Valid versionId and reason are required.",
  );
  if (!bodyResult.ok) return bodyResult.response;

  const { versionId, reason } = bodyResult.data;

  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("id, username, active_version_id")
    .eq("id", id)
    .maybeSingle();

  if (profileError) {
    return apiError("DB_ERROR", profileError.message, 500);
  }
  if (!profile) {
    return apiError("NOT_FOUND", "Page/profile not found.", 404);
  }

  const { data: targetVersion, error: targetError } = await supabaseAdmin
    .from("page_versions")
    .select("id, version_number, schema_version, config_snapshot")
    .eq("profile_id", id)
    .eq("id", versionId)
    .maybeSingle();

  if (targetError) {
    return apiError("DB_ERROR", targetError.message, 500);
  }
  if (!targetVersion) {
    return apiError("VERSION_NOT_FOUND", "Target version not found.", 404);
  }

  const { data: latestRow } = await supabaseAdmin
    .from("page_versions")
    .select("version_number")
    .eq("profile_id", id)
    .order("version_number", { ascending: false })
    .limit(1)
    .maybeSingle();

  const nextVersionNumber =
    latestRow && typeof latestRow.version_number === "number"
      ? latestRow.version_number + 1
      : 1;

  const now = new Date().toISOString();

  const { data: rollbackVersion, error: insertError } = await supabaseAdmin
    .from("page_versions")
    .insert({
      profile_id: id,
      version_number: nextVersionNumber,
      schema_version: targetVersion.schema_version,
      config_snapshot: targetVersion.config_snapshot,
      source: "admin_rollback",
      created_by: admin.id,
      note: `Rolled back to v${targetVersion.version_number}: ${reason}`,
    })
    .select("id, version_number, schema_version, source, note, created_at")
    .single();

  if (insertError) {
    return apiError("DB_ERROR", insertError.message, 500);
  }

  const { error: updateError } = await supabaseAdmin
    .from("profiles")
    .update({
      page_config: targetVersion.config_snapshot,
      schema_version: targetVersion.schema_version,
      active_version_id: rollbackVersion.id,
      published_at: now,
      updated_at: now,
    })
    .eq("id", id);

  if (updateError) {
    return apiError("DB_ERROR", updateError.message, 500);
  }

  await logAdminAction(supabaseAdmin, {
    admin,
    action: "rollback_page",
    targetType: "page",
    targetId: id,
    targetLabel: profile.username ?? id,
    metadata: {
      previousActiveVersionId: profile.active_version_id,
      restoredFromVersionId: targetVersion.id,
      restoredFromVersionNumber: targetVersion.version_number,
      newVersionId: rollbackVersion.id,
      newVersionNumber: rollbackVersion.version_number,
      reason,
    },
  });

  if (typeof profile.username === "string" && profile.username) {
    revalidatePath(`/${profile.username}`);
  }

  return apiOk({
    data: {
      profileId: id,
      username: profile.username,
      activeVersion: rollbackVersion,
    },
  });
}
