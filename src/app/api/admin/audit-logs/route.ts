import { NextResponse } from "next/server";
import { requireAdminApi } from "@/server/services/adminService";

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { supabaseAdmin } = auth;
  const { searchParams } = new URL(request.url);
  const limit = Math.min(
    200,
    Math.max(1, Number(searchParams.get("limit") ?? "100") || 100),
  );

  const { data, error } = await supabaseAdmin
    .from("admin_audit_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    return NextResponse.json({
      success: true,
      data: [],
      warning: error.message,
    });
  }

  return NextResponse.json({ success: true, data: data ?? [] });
}
