-- ============================================================================
-- CrowdUp / LinkBoost — Clean Fresh-Start Supabase Schema
-- ============================================================================
-- Run this in the Supabase SQL Editor on a fresh database.
-- Combines:
--   1. Existing codebase requirements (profiles, onboarding, auth, admin)
--   2. Draft / Published config + Versioned Rollback (page_versions)
--   3. Scalable Leads, Media Assets, Handle Redirects, and Analytics
--   4. Row Level Security (RLS), Indexes, and Triggers
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 0. Shared utility trigger for updated_at
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 1. Profiles (Core identity, plan, moderation, draft & published config)
-- ----------------------------------------------------------------------------
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  username text UNIQUE,
  display_name text NOT NULL DEFAULT '',
  bio text NOT NULL DEFAULT '',
  avatar_url text,
  category text NOT NULL DEFAULT 'General',
  keywords text[] NOT NULL DEFAULT '{}',

  -- Onboarding legacy/seed arrays (kept for onboardingService & fallback)
  social_links jsonb NOT NULL DEFAULT '[]'::jsonb,
  store_items jsonb NOT NULL DEFAULT '[]'::jsonb,
  onboarding_completed boolean NOT NULL DEFAULT false,

  -- Page presentation JSONB:
  --   page_config  = currently published live config (read by /[username])
  --   draft_config = latest editor auto-save (never affects live visitors until Publish)
  page_config jsonb,
  draft_config jsonb,
  schema_version smallint NOT NULL DEFAULT 1,
  active_version_id uuid,
  published_at timestamptz,

  -- Billing, moderation, and role
  plan text NOT NULL DEFAULT 'free'
    CHECK (plan IN ('free', 'creator', 'pro')),
  status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'suspended')),
  suspended_reason text,
  suspended_at timestamptz,
  role text NOT NULL DEFAULT 'user'
    CHECK (role IN ('user', 'admin')),

  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT profiles_username_lowercase_chk
    CHECK (username IS NULL OR username = lower(username))
);

CREATE INDEX idx_profiles_username ON public.profiles (username);
CREATE INDEX idx_profiles_status ON public.profiles (status);
CREATE INDEX idx_profiles_plan ON public.profiles (plan);
CREATE INDEX idx_profiles_role ON public.profiles (role);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Public can read active profiles (needed for /[username] & handle checks)
CREATE POLICY "Public can read profiles"
  ON public.profiles
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Authenticated users can insert/update their own profile
CREATE POLICY "Users can insert own profile"
  ON public.profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- ----------------------------------------------------------------------------
-- 2. Auto-create profile row when a new user signs up via Supabase Auth
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  raw_username text;
  raw_display_name text;
BEGIN
  raw_username := NULLIF(lower(trim(COALESCE(NEW.raw_user_meta_data->>'username', ''))), '');
  raw_display_name := COALESCE(
    NULLIF(trim(NEW.raw_user_meta_data->>'full_name'), ''),
    NULLIF(trim(NEW.raw_user_meta_data->>'display_name'), ''),
    raw_username,
    split_part(COALESCE(NEW.email, ''), '@', 1),
    ''
  );

  INSERT INTO public.profiles (id, email, username, display_name)
  VALUES (NEW.id, NEW.email, raw_username, raw_display_name)
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 3. Handle Redirects (Preserve old slugs when a creator changes username)
-- ----------------------------------------------------------------------------
CREATE TABLE public.handle_redirects (
  old_username text PRIMARY KEY,
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_handle_redirects_profile_id ON public.handle_redirects (profile_id);

ALTER TABLE public.handle_redirects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read handle redirects"
  ON public.handle_redirects
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- ----------------------------------------------------------------------------
-- 4. Page Versions (Immutable snapshots for 1-click rollback & admin recovery)
-- ----------------------------------------------------------------------------
CREATE TABLE public.page_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  version_number integer NOT NULL,
  schema_version smallint NOT NULL DEFAULT 1,
  config_snapshot jsonb NOT NULL,
  source text NOT NULL DEFAULT 'creator_publish'
    CHECK (source IN ('creator_publish', 'admin_rollback', 'admin_edit', 'system_migration')),
  created_by uuid,
  note text,
  created_at timestamptz NOT NULL DEFAULT now(),

  UNIQUE (profile_id, version_number)
);

CREATE INDEX idx_page_versions_profile_created
  ON public.page_versions (profile_id, version_number DESC);

-- Link profiles.active_version_id -> page_versions.id
ALTER TABLE public.profiles
  ADD CONSTRAINT fk_profiles_active_version
  FOREIGN KEY (active_version_id) REFERENCES public.page_versions(id)
  ON DELETE SET NULL;

ALTER TABLE public.page_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own page versions"
  ON public.page_versions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = profile_id);

CREATE POLICY "Users can insert own page versions"
  ON public.page_versions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = profile_id);

-- ----------------------------------------------------------------------------
-- 5. Media Assets (Metadata for files stored in Supabase Storage / CDN)
-- ----------------------------------------------------------------------------
CREATE TABLE public.media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  bucket text NOT NULL DEFAULT 'public-media',
  storage_path text NOT NULL,
  public_url text,
  file_name text NOT NULL,
  mime_type text NOT NULL,
  size_bytes bigint NOT NULL DEFAULT 0,
  visibility text NOT NULL DEFAULT 'public'
    CHECK (visibility IN ('public', 'gated')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_media_assets_profile ON public.media_assets (profile_id, created_at DESC);

ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own media assets"
  ON public.media_assets
  FOR ALL
  TO authenticated
  USING (auth.uid() = profile_id)
  WITH CHECK (auth.uid() = profile_id);

-- ----------------------------------------------------------------------------
-- 6. Leads (Contact form, email signup, and booking submissions)
-- ----------------------------------------------------------------------------
CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  block_id text,
  name text,
  email text,
  phone text,
  source_tag text,
  status text NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'contacted', 'archived')),
  responses jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_leads_profile_created ON public.leads (profile_id, created_at DESC);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Anyone visiting a public page can submit a lead
CREATE POLICY "Public can submit leads"
  ON public.leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Creators can read & update their own leads
CREATE POLICY "Creators can manage own leads"
  ON public.leads
  FOR SELECT
  TO authenticated
  USING (auth.uid() = profile_id);

CREATE POLICY "Creators can update own leads"
  ON public.leads
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = profile_id)
  WITH CHECK (auth.uid() = profile_id);

-- ----------------------------------------------------------------------------
-- 7. Analytics Events & Daily Rollups (Never store click counts in JSONB)
-- ----------------------------------------------------------------------------
CREATE TABLE public.page_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  block_id text,
  event_type text NOT NULL
    CHECK (event_type IN ('page_view', 'block_click', 'social_click', 'lead_submit', 'qr_scan')),
  source_tag text,
  referrer text,
  device_type text,
  country_code text,
  ip_hash text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_page_events_profile_created ON public.page_events (profile_id, created_at DESC);
CREATE INDEX idx_page_events_block_created ON public.page_events (profile_id, block_id, created_at DESC);

ALTER TABLE public.page_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can record page events"
  ON public.page_events
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Creators can read own page events"
  ON public.page_events
  FOR SELECT
  TO authenticated
  USING (auth.uid() = profile_id);

CREATE TABLE public.analytics_daily_rollups (
  day date NOT NULL,
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  block_id text NOT NULL DEFAULT '',
  source_tag text NOT NULL DEFAULT '',
  views integer NOT NULL DEFAULT 0,
  unique_views integer NOT NULL DEFAULT 0,
  clicks integer NOT NULL DEFAULT 0,
  leads integer NOT NULL DEFAULT 0,
  PRIMARY KEY (day, profile_id, block_id, source_tag)
);

ALTER TABLE public.analytics_daily_rollups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators can read own analytics rollups"
  ON public.analytics_daily_rollups
  FOR SELECT
  TO authenticated
  USING (auth.uid() = profile_id);

-- ----------------------------------------------------------------------------
-- 8. Abuse Reports & Admin Audit Logs (Service-role / Admin API)
-- ----------------------------------------------------------------------------
CREATE TABLE public.abuse_reports (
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

CREATE INDEX idx_abuse_reports_status ON public.abuse_reports (status, created_at DESC);

ALTER TABLE public.abuse_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit abuse reports"
  ON public.abuse_reports
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE TABLE public.admin_audit_logs (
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

CREATE INDEX idx_admin_audit_logs_created_at
  ON public.admin_audit_logs (created_at DESC);

ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;
-- Accessed exclusively via SUPABASE_SERVICE_ROLE_KEY in admin API routes.

-- ============================================================================
-- POST-SETUP CHECKLIST:
-- 1. Create Storage buckets in Supabase Dashboard -> Storage:
--    - "public-media" (Public bucket: avatars, logos, wallpapers, block thumbnails)
--    - "gated-files"  (Private bucket: digital products, gated PDFs)
-- 2. Promote your admin user:
--    UPDATE public.profiles
--    SET role = 'admin'
--    WHERE id = (SELECT id FROM auth.users WHERE email = 'your-email@example.com');
-- ============================================================================
