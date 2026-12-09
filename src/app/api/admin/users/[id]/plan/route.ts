import { z } from "zod";
import { logAdminAction, requireAdminApi } from "@/lib/admin/auth";
import { apiError, apiOk, parseJsonBody } from "@/lib/api/http";

const planSchema = z.object({
  plan: z.enum(["free", "creator", "pro"]),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const bodyResult = await parseJsonBody(
    request,
    planSchema,
    "Invalid plan value.",
  );
  if (!bodyResult.ok) return bodyResult.response;

  const { admin, supabaseAdmin } = auth;
  const { data: updated, error } = await supabaseAdmin
    .from("profiles")
    .update({ plan: bodyResult.data.plan })
    .eq("id", id)
    .select("id, username, plan")
    .maybeSingle();

  if (error) {
    return apiError("DB_ERROR", error.message, 500);
  }

  if (!updated) {
    return apiError("NOT_FOUND", "User profile not found.", 404);
  }

  await logAdminAction(supabaseAdmin, {
    admin,
    action: "change_plan",
    targetType: "user",
    targetId: id,
    targetLabel: updated.username ?? id,
    metadata: { plan: bodyResult.data.plan },
  });

  return apiOk({ data: updated });
}
