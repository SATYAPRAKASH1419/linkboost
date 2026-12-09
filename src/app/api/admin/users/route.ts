import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin/auth";
import type {
  AdminUserRecord,
  AccountStatus,
  UserPlan,
  UserRole,
} from "@/lib/admin/types";

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { supabaseAdmin } = auth;
  const { searchParams } = new URL(request.url);
  const search = (searchParams.get("search") ?? "").trim().toLowerCase();
  const statusFilter = searchParams.get("status") ?? "all";
  const planFilter = searchParams.get("plan") ?? "all";
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number(searchParams.get("limit") ?? "20") || 20),
  );

  // Fetch profiles (with fallback if admin columns are not yet added)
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
      return NextResponse.json(
        {
          success: false,
          error: { code: "DB_ERROR", message: fallbackRes.error.message },
        },
        { status: 500 },
      );
    }
    rawProfiles = (fallbackRes.data as Array<Record<string, unknown>>) ?? [];
  } else {
    rawProfiles = (fullRes.data as Array<Record<string, unknown>>) ?? [];
  }

  // Fetch auth users to enrich email & last_sign_in_at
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
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (planFilter !== "all" && item.plan !== planFilter) return false;
    if (search) {
      const haystack =
        `${item.username} ${item.display_name} ${item.email} ${item.category ?? ""}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });

  const total = filtered.length;
  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  return NextResponse.json({
    success: true,
    data: paginated,
    pagination: { page, limit, total },
  });
}
