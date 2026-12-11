import { NextResponse } from "next/server";
import { createClient } from "@/server/db/server";
import { createSupabaseAdminClient } from "@/server/db/admin";
import type {
  AccountStatus,
  AdminOverviewStats,
  AdminUserRecord,
  UserPlan,
  UserRole,
} from "@/types/admin";

export { createSupabaseAdminClient };

export interface AdminActor {
  id: string;
  email: string;
  displayName: string;
}

function isEmailInAdminAllowlist(email: string | undefined | null): boolean {
  if (!email) return false;
  const raw = process.env.ADMIN_EMAILS;
  if (!raw) return false;
  const allowlist = raw
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  return allowlist.includes(email.trim().toLowerCase());
}

export async function getAdminSession(): Promise<{
  user: AdminActor | null;
  isAdmin: boolean;
}> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    if (process.env.NODE_ENV === "development") {
      return {
        user: {
          id: "00000000-0000-0000-0000-000000000000",
          email: "dev-admin@localhost",
          displayName: "Dev Admin (No Auth)",
        },
        isAdmin: true,
      };
    }
    return { user: null, isAdmin: false };
  }

  const email = user.email ?? "";
  const displayName =
    (typeof user.user_metadata?.display_name === "string" &&
      user.user_metadata.display_name) ||
    (typeof user.user_metadata?.full_name === "string" &&
      user.user_metadata.full_name) ||
    email.split("@")[0] ||
    "Admin";

  const actor: AdminActor = {
    id: user.id,
    email,
    displayName,
  };

  if (user.app_metadata?.role === "admin" || isEmailInAdminAllowlist(email)) {
    return { user: actor, isAdmin: true };
  }

  const adminClient = createSupabaseAdminClient();
  const queryClient = adminClient ?? supabase;
  const { data: profile } = await queryClient
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  const isAdmin = profile?.role === "admin";
  return { user: actor, isAdmin };
}

export async function requireAdminApi(): Promise<
  | {
      ok: true;
      admin: AdminActor;
      supabaseAdmin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>;
    }
  | { ok: false; response: NextResponse }
> {
  const { user, isAdmin } = await getAdminSession();

  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          success: false,
          error: { code: "UNAUTHORIZED", message: "Authentication required." },
        },
        { status: 401 },
      ),
    };
  }

  if (!isAdmin) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          success: false,
          error: { code: "FORBIDDEN", message: "Admin privileges required." },
        },
        { status: 403 },
      ),
    };
  }

  const supabaseAdmin = createSupabaseAdminClient();
  if (!supabaseAdmin) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          success: false,
          error: {
            code: "MISSING_SERVICE_ROLE_KEY",
            message:
              "SUPABASE_SERVICE_ROLE_KEY is not configured on the server.",
          },
        },
        { status: 500 },
      ),
    };
  }

  return { ok: true, admin: user, supabaseAdmin };
}

export async function logAdminAction(
  supabaseAdmin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>,
  params: {
    admin: AdminActor;
    action: string;
    targetType: "profile" | "page" | "report" | "user";
    targetId: string;
    targetLabel?: string;
    metadata?: Record<string, unknown>;
  },
) {
  const { error } = await supabaseAdmin.from("admin_audit_logs").insert({
    admin_id: params.admin.id,
    admin_email: params.admin.email,
    action: params.action,
    target_type: params.targetType,
    target_id: params.targetId,
    target_label: params.targetLabel ?? null,
    metadata: params.metadata ?? {},
  });

  if (error) {
    console.warn("Failed to write admin_audit_logs:", error.message);
  }
}

export async function getAdminOverviewStats(
  supabaseAdmin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>,
): Promise<AdminOverviewStats> {
  const schemaWarnings: string[] = [];

  let profiles: Array<Record<string, unknown>> = [];
  const fullRes = await supabaseAdmin
    .from("profiles")
    .select("id, onboarding_completed, plan, status");

  if (fullRes.error) {
    schemaWarnings.push(
      "Run docs/sql/admin_schema.sql in Supabase to enable plan, status, reports, and audit logs.",
    );
    const fallbackRes = await supabaseAdmin
      .from("profiles")
      .select("id, onboarding_completed");
    profiles = (fallbackRes.data as Array<Record<string, unknown>>) ?? [];
  } else {
    profiles = (fullRes.data as Array<Record<string, unknown>>) ?? [];
  }

  let openReports = 0;
  const reportsRes = await supabaseAdmin
    .from("abuse_reports")
    .select("id", { count: "exact", head: true })
    .eq("status", "open");

  if (reportsRes.error) {
    if (!schemaWarnings.length) {
      schemaWarnings.push(
        "abuse_reports table not found. Run docs/sql/admin_schema.sql.",
      );
    }
  } else {
    openReports = reportsRes.count ?? 0;
  }

  return {
    totalUsers: profiles.length,
    onboardedUsers: profiles.filter((p) => Boolean(p.onboarding_completed))
      .length,
    activePages: profiles.filter((p) => (p.status ?? "active") === "active")
      .length,
    suspendedPages: profiles.filter((p) => p.status === "suspended").length,
    openReports,
    planBreakdown: {
      free: profiles.filter((p) => (p.plan ?? "free") === "free").length,
      creator: profiles.filter((p) => p.plan === "creator").length,
      pro: profiles.filter((p) => p.plan === "pro").length,
    },
    schemaWarnings,
  };
}

export async function listAdminUsers(
  supabaseAdmin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>,
  params: {
    search: string;
    statusFilter: string;
    planFilter: string;
    page: number;
    limit: number;
  },
): Promise<
  | {
      ok: true;
      data: AdminUserRecord[];
      pagination: { page: number; limit: number; total: number };
    }
  | { ok: false; message: string }
> {
  let rawProfiles: Array<Record<string, unknown>> = [];
  const fullRes = await supabaseAdmin
    .from("profiles")
    .select(
      "id, username, display_name, category, avatar_url, onboarding_completed, plan, status, role, suspended_reason, suspended_at, social_links, store_items, created_at",
    )
    .order("created_at", { ascending: false });

  if (fullRes.error) {
    const fallbackRes = await supabaseAdmin
      .from("profiles")
      .select(
        "id, username, display_name, category, avatar_url, onboarding_completed, social_links, store_items",
      );
    if (fallbackRes.error) {
      return { ok: false, message: fallbackRes.error.message };
    }
    rawProfiles = (fallbackRes.data as Array<Record<string, unknown>>) ?? [];
  } else {
    rawProfiles = (fullRes.data as Array<Record<string, unknown>>) ?? [];
  }

  const authUsersMap = new Map<
    string,
    { email: string; created_at: string | null; last_sign_in_at: string | null }
  >();
  const { data: authList } = await supabaseAdmin.auth.admin.listUsers({
    page: 1,
    perPage: 1000,
  });
  for (const u of authList?.users ?? []) {
    authUsersMap.set(u.id, {
      email: u.email ?? "",
      created_at: u.created_at ?? null,
      last_sign_in_at: u.last_sign_in_at ?? null,
    });
  }

  const merged: AdminUserRecord[] = rawProfiles.map((row) => {
    const id = String(row.id);
    const authUser = authUsersMap.get(id);
    const socialLinks = Array.isArray(row.social_links) ? row.social_links : [];
    const storeItems = Array.isArray(row.store_items) ? row.store_items : [];

    return {
      id,
      email: authUser?.email ?? "",
      username: String(row.username ?? ""),
      display_name: String(row.display_name ?? ""),
      category: typeof row.category === "string" ? row.category : null,
      avatar_url: typeof row.avatar_url === "string" ? row.avatar_url : null,
      onboarding_completed: Boolean(row.onboarding_completed),
      plan: (["free", "creator", "pro"].includes(String(row.plan))
        ? String(row.plan)
        : "free") as UserPlan,
      status: (row.status === "suspended"
        ? "suspended"
        : "active") as AccountStatus,
      role: (row.role === "admin" ? "admin" : "user") as UserRole,
      suspended_reason:
        typeof row.suspended_reason === "string" ? row.suspended_reason : null,
      suspended_at:
        typeof row.suspended_at === "string" ? row.suspended_at : null,
      social_links_count: socialLinks.length,
      store_items_count: storeItems.length,
      created_at:
        (typeof row.created_at === "string" ? row.created_at : null) ??
        authUser?.created_at ??
        null,
      last_sign_in_at: authUser?.last_sign_in_at ?? null,
    };
  });

  const filtered = merged.filter((item) => {
    if (params.statusFilter !== "all" && item.status !== params.statusFilter)
      return false;
    if (params.planFilter !== "all" && item.plan !== params.planFilter)
      return false;
    if (params.search) {
      const haystack =
        `${item.username} ${item.display_name} ${item.email} ${item.category ?? ""}`.toLowerCase();
      if (!haystack.includes(params.search)) return false;
    }
    return true;
  });

  const total = filtered.length;
  const start = (params.page - 1) * params.limit;
  return {
    ok: true,
    data: filtered.slice(start, start + params.limit),
    pagination: { page: params.page, limit: params.limit, total },
  };
}
