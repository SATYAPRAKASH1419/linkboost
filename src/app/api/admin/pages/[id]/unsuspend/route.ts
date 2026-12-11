import {
  logAdminAction,
  requireAdminApi,
} from "@/server/services/adminService";
import { apiError, apiOk } from "@/lib/http";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { admin, supabaseAdmin } = auth;

  const { data: updated, error } = await supabaseAdmin
    .from("profiles")
    .update({
      status: "active",
      suspended_reason: null,
      suspended_at: null,
    })
    .eq("id", id)
    .select("id, username, status")
    .maybeSingle();

  if (error) {
    return apiError("DB_ERROR", error.message, 500);
  }

  if (!updated) {
    return apiError("NOT_FOUND", "Page/profile not found.", 404);
  }

  await logAdminAction(supabaseAdmin, {
    admin,
    action: "unsuspend_page",
    targetType: "page",
    targetId: id,
    targetLabel: updated.username ?? id,
  });

  return apiOk({ data: updated });
}
