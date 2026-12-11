import {
  logAdminAction,
  requireAdminApi,
} from "@/server/services/adminService";
import { apiError, apiOk } from "@/lib/http";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { admin, supabaseAdmin } = auth;

  if (id === admin.id) {
    return apiError(
      "SELF_DELETE_FORBIDDEN",
      "You cannot delete your own admin account from here.",
      400,
    );
  }

  const { data: existing } = await supabaseAdmin
    .from("profiles")
    .select("username")
    .eq("id", id)
    .maybeSingle();

  const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(id);
  if (deleteError) {
    return apiError("AUTH_DELETE_ERROR", deleteError.message, 500);
  }

  // Clean up profile row in case cascade is not configured
  await supabaseAdmin.from("profiles").delete().eq("id", id);

  await logAdminAction(supabaseAdmin, {
    admin,
    action: "delete_user",
    targetType: "user",
    targetId: id,
    targetLabel: existing?.username ?? id,
  });

  return apiOk({ data: { id } });
}
