import { cache } from "react";
import { connection } from "next/server";
import { createClient } from "@/server/db/server";
import { createSupabaseAdminClient } from "@/server/db/admin";
import { RESERVED_SLUGS, normalizeUsername } from "@/lib/authValidation";
import type { ProfileRecord, SavedPageConfig } from "@/lib/publicPageConfig";

export interface DashboardProfileResult {
  user: {
    id: string;
    email: string;
    user_metadata: Record<string, unknown>;
  } | null;
  profile:
    | (ProfileRecord & {
        avatar_url?: string | null;
        onboarding_completed?: boolean | null;
        category?: string | null;
        draft_config?: Partial<SavedPageConfig> | null;
      })
    | null;
}

export const getDashboardProfile = cache(
  async (): Promise<DashboardProfileResult> => {
    await connection();
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { user: null, profile: null };
    }

    let profile: DashboardProfileResult["profile"] = null;
    const res = await supabase
      .from("profiles")
      .select(
        "username, display_name, bio, avatar_url, category, onboarding_completed, social_links, store_items, page_config, draft_config",
      )
      .eq("id", user.id)
      .maybeSingle();

    if (res.error) {
      const legacyRes = await supabase
        .from("profiles")
        .select(
          "username, display_name, bio, avatar_url, category, onboarding_completed, social_links, store_items, page_config",
        )
        .eq("id", user.id)
        .maybeSingle();
      if (legacyRes.error) {
        const fallback = await supabase
          .from("profiles")
          .select(
            "username, display_name, bio, avatar_url, category, onboarding_completed, social_links, store_items",
          )
          .eq("id", user.id)
          .maybeSingle();
        profile = fallback.data as DashboardProfileResult["profile"];
      } else {
        profile = legacyRes.data as DashboardProfileResult["profile"];
      }
    } else {
      profile = res.data as DashboardProfileResult["profile"];
    }

    return {
      user: {
        id: user.id,
        email: user.email ?? "",
        user_metadata: (user.user_metadata ?? {}) as Record<string, unknown>,
      },
      profile,
    };
  },
);

export function extractPageConfig(
  profile: DashboardProfileResult["profile"],
  meta: Record<string, unknown>,
): Partial<SavedPageConfig> | null {
  return (
    (profile?.draft_config as Partial<SavedPageConfig> | null | undefined) ??
    (profile?.page_config as Partial<SavedPageConfig> | null | undefined) ??
    (meta.page_config as Partial<SavedPageConfig> | null | undefined) ??
    null
  );
}

export async function fetchPublicProfile(
  rawUsername: string,
): Promise<(ProfileRecord & { status?: string | null }) | null> {
  const cleanUsername = normalizeUsername(decodeURIComponent(rawUsername));
  if (!cleanUsername || RESERVED_SLUGS.has(cleanUsername)) {
    return null;
  }

  const supabase = createSupabaseAdminClient() ?? (await createClient());

  const fullQuery = await supabase
    .from("profiles")
    .select(
      "id, username, display_name, bio, category, social_links, store_items, page_config, status",
    )
    .eq("username", cleanUsername)
    .maybeSingle();

  if (fullQuery.data) {
    return fullQuery.data as ProfileRecord & { status?: string | null };
  }

  if (fullQuery.error) {
    const fallbackQuery = await supabase
      .from("profiles")
      .select(
        "id, username, display_name, bio, category, social_links, store_items",
      )
      .eq("username", cleanUsername)
      .maybeSingle();

    if (fallbackQuery.data) {
      return fallbackQuery.data as ProfileRecord;
    }

    if (fallbackQuery.error) {
      const minimalQuery = await supabase
        .from("profiles")
        .select("id, username, display_name, bio")
        .eq("username", cleanUsername)
        .maybeSingle();
      if (minimalQuery.data) {
        return minimalQuery.data as ProfileRecord;
      }
    }
  }

  // Fallback for logged-in user whose username is in auth metadata
  try {
    const authSupabase = await createClient();
    const {
      data: { user },
    } = await authSupabase.auth.getUser();
    const meta = user?.user_metadata ?? {};
    const metaUsername =
      typeof meta.username === "string" ? normalizeUsername(meta.username) : "";

    if (user && metaUsername === cleanUsername) {
      return {
        id: user.id,
        username: cleanUsername,
        display_name:
          (typeof meta.full_name === "string" && meta.full_name) ||
          (typeof meta.display_name === "string" && meta.display_name) ||
          cleanUsername,
        bio: typeof meta.bio === "string" ? meta.bio : "",
        category: typeof meta.category === "string" ? meta.category : undefined,
        social_links: Array.isArray(meta.social_links)
          ? meta.social_links
          : undefined,
        store_items: Array.isArray(meta.store_items)
          ? meta.store_items
          : undefined,
        page_config:
          meta.page_config && typeof meta.page_config === "object"
            ? (meta.page_config as ProfileRecord["page_config"])
            : undefined,
      };
    }
  } catch {
    // Ignore auth fallback errors on public route
  }

  return null;
}

export async function getAuthUserSummary(): Promise<{
  id: string;
  email?: string;
} | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user ? { id: user.id, email: user.email } : null;
  } catch {
    return null;
  }
}
