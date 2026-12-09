import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin/auth";
import type { AdminOverviewStats } from "@/lib/admin/types";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { supabaseAdmin } = auth;
  const schemaWarnings: string[] = [];

  // Query profiles with fallback if admin columns aren't migrated yet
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

  const stats: AdminOverviewStats = {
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

  return NextResponse.json({ success: true, data: stats });
}
