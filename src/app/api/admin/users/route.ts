import { NextResponse } from "next/server";
import {
  listAdminUsers,
  requireAdminApi,
} from "@/server/services/adminService";

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const search = (searchParams.get("search") ?? "").trim().toLowerCase();
  const statusFilter = searchParams.get("status") ?? "all";
  const planFilter = searchParams.get("plan") ?? "all";
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number(searchParams.get("limit") ?? "20") || 20),
  );

  const result = await listAdminUsers(auth.supabaseAdmin, {
    search,
    statusFilter,
    planFilter,
    page,
    limit,
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        success: false,
        error: { code: "DB_ERROR", message: result.message },
      },
      { status: 500 },
    );
  }

  return NextResponse.json({
    success: true,
    data: result.data,
    pagination: result.pagination,
  });
}
