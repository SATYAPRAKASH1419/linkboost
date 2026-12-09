import { NextResponse } from "next/server";
import { z } from "zod";
import { logAdminAction, requireAdminApi } from "@/lib/admin/auth";

const updateReportSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["open", "resolved", "dismissed"]),
  suspendTarget: z.boolean().optional().default(false),
  suspendReason: z.string().trim().max(500).optional(),
});

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { supabaseAdmin } = auth;
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? "all";

  let query = supabaseAdmin
    .from("abuse_reports")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (status !== "all") {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) {
    // Graceful empty list if migration hasn't been run yet
    return NextResponse.json({
      success: true,
      data: [],
      warning: error.message,
    });
  }

  return NextResponse.json({ success: true, data: data ?? [] });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const body = await request.json().catch(() => null);
  const parsed = updateReportSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid report update payload.",
        },
      },
      { status: 400 },
    );
  }

  const { admin, supabaseAdmin } = auth;
  const { id, status, suspendTarget, suspendReason } = parsed.data;

  const { data: report, error } = await supabaseAdmin
    .from("abuse_reports")
    .update({
      status,
      resolved_by: status === "open" ? null : admin.id,
      resolved_at: status === "open" ? null : new Date().toISOString(),
    })
    .eq("id", id)
    .select("*")
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { success: false, error: { code: "DB_ERROR", message: error.message } },
      { status: 500 },
    );
  }

  if (!report) {
    return NextResponse.json(
      {
        success: false,
        error: { code: "NOT_FOUND", message: "Report not found." },
      },
      { status: 404 },
    );
  }

  if (suspendTarget && report.target_profile_id) {
    const reason =
      suspendReason || `Suspended following abuse report: ${report.reason}`;
    await supabaseAdmin
      .from("profiles")
      .update({
        status: "suspended",
        suspended_reason: reason,
        suspended_at: new Date().toISOString(),
      })
      .eq("id", report.target_profile_id);

    await logAdminAction(supabaseAdmin, {
      admin,
      action: "suspend_page",
      targetType: "page",
      targetId: String(report.target_profile_id),
      targetLabel: report.target_username,
      metadata: { reason, reportId: id },
    });
  }

  await logAdminAction(supabaseAdmin, {
    admin,
    action: `report_${status}`,
    targetType: "report",
    targetId: id,
    targetLabel: report.target_username,
    metadata: { status },
  });

  return NextResponse.json({ success: true, data: report });
}
