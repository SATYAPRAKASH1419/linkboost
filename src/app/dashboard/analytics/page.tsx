import { Suspense } from 'react';
import { connection } from 'next/server';
import {
  extractPageConfig,
  getDashboardProfile,
} from '@/lib/dashboard/getDashboardProfile';
import { buildPublicPageData } from '@/lib/publicPageConfig';
import { AnalyticsWorkspace } from '@/components/dashboard/analytics/AnalyticsWorkspace';
import type { ActiveBlockSummary } from '@/components/dashboard/analytics/types';
import { CrowdUpSkeletonOverlay } from '@/components/ui/CrowdUpLoader';

function AnalyticsSkeleton() {
  return (
    <CrowdUpSkeletonOverlay size={48}>
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-72 rounded-xl bg-surface-card border border-border-subtle" />
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-28 rounded-xl border border-border-subtle bg-surface-card"
            />
          ))}
        </div>
        <div className="h-72 rounded-xl border border-border-subtle bg-surface-card" />
      </div>
    </CrowdUpSkeletonOverlay>
  );
}

async function AnalyticsContent() {
  await connection();
  const { user, profile } = await getDashboardProfile();
  const meta = user?.user_metadata ?? {};
  const username = String(profile?.username ?? meta.username ?? '');

  const pageData = buildPublicPageData({
    username,
    display_name: String(profile?.display_name ?? meta.display_name ?? ''),
    bio: String(profile?.bio ?? meta.bio ?? ''),
    social_links: profile?.social_links ?? null,
    store_items: profile?.store_items ?? null,
    page_config: extractPageConfig(profile, meta),
  });

  const activeBlocks: ActiveBlockSummary[] = pageData.blocks
    .filter((b) => b.enabled && b.type !== 'header')
    .map((b) => ({
      id: b.id,
      title: b.title || 'Untitled block',
      kind: (b.kind ?? b.type).replace(/_/g, ' '),
      category: b.type,
      price: b.price,
    }));

  return (
    <AnalyticsWorkspace
      username={username}
      activeBlocks={activeBlocks}
    />
  );
}

export default function AnalyticsPage() {
  return (
    <Suspense fallback={<AnalyticsSkeleton />}>
      <AnalyticsContent />
    </Suspense>
  );
}
