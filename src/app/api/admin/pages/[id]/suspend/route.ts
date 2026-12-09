import { z } from "zod";
import { logAdminAction, requireAdminApi } from "@/lib/admin/auth";
import { apiError, apiOk, parseJsonBody } from "@/lib/api/http";

const suspendSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(3, "Reason must be at least 3 characters")
    .max(500),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { admin, supabaseAdmin } = auth;

  if (id === admin.id) {
    return apiError(
      "SELF_SUSPEND_FORBIDDEN",
      "Cannot suspend your own account.",
      400,
    );
  }

  const bodyResult = await parseJsonBody(
    request,
    suspendSchema,
    "Suspension reason is required.",
  );
  if (!bodyResult.ok) return bodyResult.response;

  const { data: updated, error } = await supabaseAdmin
    .from("profiles")
    .update({
      status: "suspended",
      suspended_reason: bodyResult.data.reason,
      suspended_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id, username, status, suspended_reason, suspended_at")
    .maybeSingle();

  if (error) {
    return apiError("DB_ERROR", error.message, 500);
  }

  if (!updated) {
    return apiError("NOT_FOUND", "Page/profile not found.", 404);
  }

  await logAdminAction(supabaseAdmin, {
    admin,
    action: "suspend_page",
    targetType: "page",
    targetId: id,
    targetLabel: updated.username ?? id,
    metadata: { reason: bodyResult.data.reason },
  });

  return apiOk({ data: updated });
}
