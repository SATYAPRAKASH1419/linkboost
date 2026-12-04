-- LinkBoost Admin & Moderation Schema
-- Run this in your Supabase SQL Editor to enable admin roles, page suspension,
-- plan management, abuse reports, and admin audit logging.

-- 1. Extend profiles with plan, moderation status, and role
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS plan text NOT NULL DEFAULT 'free'
    CHECK (plan IN ('free', 'creator', 'pro')),
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'suspended')),
  ADD COLUMN IF NOT EXISTS suspended_reason text,
  ADD COLUMN IF NOT EXISTS suspended_at timestamptz,
  ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT 'user'
    CHECK (role IN ('user', 'admin'));

CREATE INDEX IF NOT EXISTS idx_profiles_status ON public.profiles (status);
CREATE INDEX IF NOT EXISTS idx_profiles_plan ON public.profiles (plan);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles (role);

-- 2. Abuse reports table
CREATE TABLE IF NOT EXISTS public.abuse_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  target_profile_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  target_username text NOT NULL,
  reporter_email text,
  reason text NOT NULL,
  details text,
  status text NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'resolved', 'dismissed')),
  resolved_by uuid,
  resolved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_abuse_reports_status ON public.abuse_reports (status, created_at DESC);

ALTER TABLE public.abuse_reports ENABLE ROW LEVEL SECURITY;

-- Anyone can submit an abuse report; only service role (admin API) can read/update
DROP POLICY IF EXISTS "Anyone can submit abuse reports" ON public.abuse_reports;
CREATE POLICY "Anyone can submit abuse reports"
  ON public.abuse_reports
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- 3. Admin audit logs table
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid NOT NULL,
  admin_email text,
  action text NOT NULL,
  target_type text NOT NULL,
  target_id text NOT NULL,
  target_label text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_created_at
  ON public.admin_audit_logs (created_at DESC);

ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;
-- No public policies on admin_audit_logs: accessed exclusively via SUPABASE_SERVICE_ROLE_KEY.

-- ============================================================================
-- HOW TO PROMOTE YOUR ACCOUNT TO ADMIN:
-- Replace 'admin@example.com' with your account email and run:
--
-- UPDATE public.profiles
-- SET role = 'admin'
-- WHERE id = (SELECT id FROM auth.users WHERE email = 'admin@example.com');
-- ============================================================================
