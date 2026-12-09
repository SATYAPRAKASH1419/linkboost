import { cache } from "react";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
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
        "username, display_name, bio, avatar_url, category, onboarding_completed, social_links, store_items, page_config",
      )
      .eq("id", user.id)
      .maybeSingle();

    if (res.error) {
      const fallback = await supabase
        .from("profiles")
        .select(
          "username, display_name, bio, avatar_url, category, onboarding_completed, social_links, store_items",
        )
        .eq("id", user.id)
        .maybeSingle();
      profile = fallback.data as DashboardProfileResult["profile"];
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
    (profile?.page_config as Partial<SavedPageConfig> | null | undefined) ??
    (meta.page_config as Partial<SavedPageConfig> | null | undefined) ??
    null
  );
}
