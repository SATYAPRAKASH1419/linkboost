import { NextResponse } from 'next/server';
import { z } from 'zod';
import { logAdminAction, requireAdminApi } from '@/lib/admin/auth';

const suspendSchema = z.object({
  reason: z.string().trim().min(3, 'Reason must be at least 3 characters').max(500),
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
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SELF_SUSPEND_FORBIDDEN', message: 'Cannot suspend your own account.' },
      },
      { status: 400 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = suspendSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Suspension reason is required.',
        },
      },
      { status: 400 },
    );
  }

  const { data: updated, error } = await supabaseAdmin
    .from('profiles')
    .update({
      status: 'suspended',
      suspended_reason: parsed.data.reason,
      suspended_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('id, username, status, suspended_reason, suspended_at')
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { success: false, error: { code: 'DB_ERROR', message: error.message } },
      { status: 500 },
    );
  }

  if (!updated) {
    return NextResponse.json(
      { success: false, error: { code: 'NOT_FOUND', message: 'Page/profile not found.' } },
      { status: 404 },
    );
  }

  await logAdminAction(supabaseAdmin, {
    admin,
    action: 'suspend_page',
    targetType: 'page',
    targetId: id,
    targetLabel: updated.username ?? id,
    metadata: { reason: parsed.data.reason },
  });

  return NextResponse.json({ success: true, data: updated });
}
