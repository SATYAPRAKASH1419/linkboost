import { NextResponse } from 'next/server';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';

export interface AdminActor {
  id: string;
  email: string;
  displayName: string;
}

export function createSupabaseAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return null;
  }

  return createSupabaseClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function isEmailInAdminAllowlist(email: string | undefined | null): boolean {
  if (!email) return false;
  const raw = process.env.ADMIN_EMAILS;
  if (!raw) return false;
  const allowlist = raw
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  return allowlist.includes(email.trim().toLowerCase());
}

export async function getAdminSession(): Promise<{
  user: AdminActor | null;
  isAdmin: boolean;
}> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    if (process.env.NODE_ENV === 'development') {
      return {
        user: {
          id: '00000000-0000-0000-0000-000000000000',
          email: 'dev-admin@localhost',
          displayName: 'Dev Admin (No Auth)',
        },
        isAdmin: true,
      };
    }
    return { user: null, isAdmin: false };
  }

  const email = user.email ?? '';
  const displayName =
    (typeof user.user_metadata?.display_name === 'string' && user.user_metadata.display_name) ||
    (typeof user.user_metadata?.full_name === 'string' && user.user_metadata.full_name) ||
    email.split('@')[0] ||
    'Admin';

  const actor: AdminActor = {
    id: user.id,
    email,
    displayName,
  };

  if (user.app_metadata?.role === 'admin' || isEmailInAdminAllowlist(email)) {
    return { user: actor, isAdmin: true };
  }

  const adminClient = createSupabaseAdminClient();
  const queryClient = adminClient ?? supabase;
  const { data: profile } = await queryClient
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();

  const isAdmin = profile?.role === 'admin';
  return { user: actor, isAdmin };
}

export async function requireAdminApi(): Promise<
  | {
      ok: true;
      admin: AdminActor;
      supabaseAdmin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>;
    }
  | { ok: false; response: NextResponse }
> {
  const { user, isAdmin } = await getAdminSession();

  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required.' } },
        { status: 401 },
      ),
    };
  }

  if (!isAdmin) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Admin privileges required.' } },
        { status: 403 },
      ),
    };
  }

  const supabaseAdmin = createSupabaseAdminClient();
  if (!supabaseAdmin) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          success: false,
          error: {
            code: 'MISSING_SERVICE_ROLE_KEY',
            message: 'SUPABASE_SERVICE_ROLE_KEY is not configured on the server.',
          },
        },
        { status: 500 },
      ),
    };
  }

  return { ok: true, admin: user, supabaseAdmin };
}

export async function logAdminAction(
  supabaseAdmin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>,
  params: {
    admin: AdminActor;
    action: string;
    targetType: 'profile' | 'page' | 'report' | 'user';
    targetId: string;
    targetLabel?: string;
    metadata?: Record<string, unknown>;
  },
) {
  const { error } = await supabaseAdmin.from('admin_audit_logs').insert({
    admin_id: params.admin.id,
    admin_email: params.admin.email,
    action: params.action,
    target_type: params.targetType,
    target_id: params.targetId,
    target_label: params.targetLabel ?? null,
    metadata: params.metadata ?? {},
  });

  if (error) {
    console.warn('Failed to write admin_audit_logs:', error.message);
  }
}
