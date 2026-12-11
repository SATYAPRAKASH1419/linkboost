import { NextResponse } from "next/server";
import {
  getAdminOverviewStats,
  requireAdminApi,
} from "@/server/services/adminService";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const stats = await getAdminOverviewStats(auth.supabaseAdmin);
  return NextResponse.json({ success: true, data: stats });
}
