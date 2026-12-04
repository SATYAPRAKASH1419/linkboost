import { NextResponse } from 'next/server';
import { z } from 'zod';
import { logAdminAction, requireAdminApi } from '@/lib/admin/auth';

const planSchema = z.object({
  plan: z.enum(['free', 'creator', 'pro']),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = planSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid plan value.' },
      },
      { status: 400 },
    );
  }

  const { admin, supabaseAdmin } = auth;
  const { data: updated, error } = await supabaseAdmin
    .from('profiles')
    .update({ plan: parsed.data.plan })
    .eq('id', id)
    .select('id, username, plan')
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { success: false, error: { code: 'DB_ERROR', message: error.message } },
      { status: 500 },
    );
  }

  if (!updated) {
    return NextResponse.json(
      { success: false, error: { code: 'NOT_FOUND', message: 'User profile not found.' } },
      { status: 404 },
    );
  }

  await logAdminAction(supabaseAdmin, {
    admin,
    action: 'change_plan',
    targetType: 'user',
    targetId: id,
    targetLabel: updated.username ?? id,
    metadata: { plan: parsed.data.plan },
  });

  return NextResponse.json({ success: true, data: updated });
}
