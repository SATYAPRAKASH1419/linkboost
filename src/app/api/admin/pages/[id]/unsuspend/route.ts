import { NextResponse } from 'next/server';
import { logAdminAction, requireAdminApi } from '@/lib/admin/auth';

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { admin, supabaseAdmin } = auth;

  const { data: updated, error } = await supabaseAdmin
    .from('profiles')
    .update({
      status: 'active',
      suspended_reason: null,
      suspended_at: null,
    })
    .eq('id', id)
    .select('id, username, status')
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
    action: 'unsuspend_page',
    targetType: 'page',
    targetId: id,
    targetLabel: updated.username ?? id,
  });

  return NextResponse.json({ success: true, data: updated });
}
