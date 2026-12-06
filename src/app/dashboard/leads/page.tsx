import { Suspense } from 'react';
import { connection } from 'next/server';
import {
  extractPageConfig,
  getDashboardProfile,
} from '@/lib/dashboard/getDashboardProfile';
import { buildPublicPageData } from '@/lib/publicPageConfig';
import { LeadsWorkspace } from '@/components/dashboard/leads/LeadsWorkspace';
import {
  formatResponseKindLabel,
  getResponseBlockMeta,
  isResponseBlockKind,
} from '@/lib/constants/leads';
import type { CaptureBlockMetric } from '@/components/dashboard/leads/types';
import { CrowdUpSkeletonOverlay } from '@/components/ui/CrowdUpLoader';

function LeadsSkeleton() {
  return (
    <CrowdUpSkeletonOverlay size={48}>
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-64 rounded-xl bg-surface-card border border-border-subtle" />
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-xl border border-border-subtle bg-surface-card"
            />
          ))}
        </div>
        <div className="h-72 rounded-xl border border-border-subtle bg-surface-card" />
      </div>
    </CrowdUpSkeletonOverlay>
  );
}

async function LeadsContent() {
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

  const configuredBlocks: CaptureBlockMetric[] = pageData.blocks
    .filter((b) => b.enabled && isResponseBlockKind(b.kind))
    .map((b) => {
      const kind = b.kind as CaptureBlockMetric['kind'];
      const metaEntry = getResponseBlockMeta(kind);
      return {
        id: b.id,
        title: b.title || formatResponseKindLabel(kind),
        kind,
        kindLabel: formatResponseKindLabel(kind),
        category: metaEntry?.category ?? 'Lead Capture',
        leadsCount: 0,
        conversionRate: 0,
        lastCapturedAt: null,
        topSourceTag: null,
      };
    });

  return <LeadsWorkspace configuredBlocks={configuredBlocks} />;
}

export default function LeadsPage() {
  return (
    <Suspense fallback={<LeadsSkeleton />}>
      <LeadsContent />
    </Suspense>
  );
}
