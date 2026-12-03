import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';
import { RESERVED_SLUGS } from '@/app/api/auth/check-username/route';
import {
  buildPublicPageData,
  type ProfileRecord,
} from '@/lib/publicPageConfig';
import { PublicProfileView } from '@/components/public/PublicProfileView';

async function fetchPublicProfile(rawUsername: string): Promise<ProfileRecord | null> {
  const cleanUsername = decodeURIComponent(rawUsername).toLowerCase().trim();
  if (!cleanUsername || RESERVED_SLUGS.has(cleanUsername)) {
    return null;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl) {
    return null;
  }

  const supabase = serviceRoleKey
    ? createSupabaseAdmin(supabaseUrl, serviceRoleKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : await createClient();

  const fullQuery = await supabase
    .from('profiles')
    .select(
      'id, username, display_name, bio, category, social_links, store_items, page_config',
    )
    .eq('username', cleanUsername)
    .maybeSingle();

  if (fullQuery.data) {
    return fullQuery.data as ProfileRecord;
  }

  if (fullQuery.error) {
    const fallbackQuery = await supabase
      .from('profiles')
      .select('id, username, display_name, bio, category, social_links, store_items')
      .eq('username', cleanUsername)
      .maybeSingle();

    if (fallbackQuery.data) {
      return fallbackQuery.data as ProfileRecord;
    }

    if (fallbackQuery.error) {
      const minimalQuery = await supabase
        .from('profiles')
        .select('id, username, display_name, bio')
        .eq('username', cleanUsername)
        .maybeSingle();
      if (minimalQuery.data) {
        return minimalQuery.data as ProfileRecord;
      }
    }
  }

  // Fallback for logged-in user whose username is in auth metadata
  try {
    const authSupabase = await createClient();
    const {
      data: { user },
    } = await authSupabase.auth.getUser();
    const meta = user?.user_metadata ?? {};
    const metaUsername =
      typeof meta.username === 'string' ? meta.username.toLowerCase().trim() : '';

    if (user && metaUsername === cleanUsername) {
      return {
        id: user.id,
        username: cleanUsername,
        display_name:
          (typeof meta.full_name === 'string' && meta.full_name) ||
          (typeof meta.display_name === 'string' && meta.display_name) ||
          cleanUsername,
        bio: typeof meta.bio === 'string' ? meta.bio : '',
        category: typeof meta.category === 'string' ? meta.category : undefined,
        social_links: Array.isArray(meta.social_links) ? meta.social_links : undefined,
        store_items: Array.isArray(meta.store_items) ? meta.store_items : undefined,
        page_config:
          meta.page_config && typeof meta.page_config === 'object'
            ? (meta.page_config as ProfileRecord['page_config'])
            : undefined,
      };
    }
  } catch {
    // Ignore auth fallback errors on public route
  }

  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  const profile = await fetchPublicProfile(username);

  if (!profile) {
    return {
      title: 'Page not found | LinkBoost',
    };
  }

  const displayName = profile.display_name?.trim() || `@${profile.username}`;
  const description =
    profile.bio?.trim() || `Check out ${displayName}'s links and products on LinkBoost.`;

  return {
    title: `${displayName} (@${profile.username}) | LinkBoost`,
    description,
    openGraph: {
      title: `${displayName} (@${profile.username})`,
      description,
      type: 'profile',
    },
  };
}

async function PublicUsernameContent({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const profile = await fetchPublicProfile(username);

  if (!profile) {
    notFound();
  }

  const pageData = buildPublicPageData(profile);

  return <PublicProfileView initialData={pageData} />;
}

export default function PublicUsernamePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#FAF8F5]" />}>
      <PublicUsernameContent params={params} />
    </Suspense>
  );
}
