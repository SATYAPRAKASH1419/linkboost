'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { LeadDirectoryView } from './directory/LeadDirectoryView';
import { CaptureBlocksView } from './channels/CaptureBlocksView';
import { ExportWebhooksView } from './automations/ExportWebhooksView';
import { getSampleCaptureBlocks, getSampleLeads } from './sampleData';
import type { AudienceTab, CaptureBlockMetric } from './types';

const TAB_HEADINGS: Record<AudienceTab, { title: string; subtitle: string }> = {
  directory: {
    title: 'Lead Directory',
    subtitle: 'Everyone who unlocked a resource, subscribed, or contacted you — with ?src= attribution.',
  },
  channels: {
    title: 'Capture Blocks',
    subtitle: 'Conversion performance across your Gated PDFs, Email Signups, and Contact Forms.',
  },
  automations: {
    title: 'Export & Webhooks',
    subtitle: 'Download segmented CSV lists or stream real-time lead payloads to your tools.',
  },
};

export function LeadsWorkspace({
  configuredBlocks,
}: {
  configuredBlocks: CaptureBlockMetric[];
}) {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');

  const activeTab: AudienceTab =
    tabParam === 'channels'
      ? 'channels'
      : tabParam === 'automations'
        ? 'automations'
        : 'directory';

  const [sampleMode, setSampleMode] = useState(false);

  const leads = sampleMode ? getSampleLeads() : [];
  const blocks = sampleMode
    ? getSampleCaptureBlocks(configuredBlocks)
    : configuredBlocks;
  const heading = TAB_HEADINGS[activeTab];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-xl font-semibold tracking-tight text-text-primary">
            {heading.title}
          </h1>
          <p className="mt-0.5 text-xs text-text-muted">{heading.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setSampleMode((prev) => !prev)}
          aria-pressed={sampleMode}
          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
            sampleMode
              ? 'border-brand/40 bg-brand-muted text-brand'
              : 'border-border-subtle bg-surface-card text-text-secondary hover:border-border-default hover:text-text-primary'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              sampleMode ? 'bg-brand' : 'bg-text-subtle'
            }`}
          />
          {sampleMode ? 'Viewing sample data' : 'Preview sample data'}
        </button>
      </div>

      {activeTab === 'directory' && <LeadDirectoryView leads={leads} />}
      {activeTab === 'channels' && (
        <CaptureBlocksView blocks={blocks} leads={leads} />
      )}
      {activeTab === 'automations' && <ExportWebhooksView leads={leads} />}
    </div>
  );
}
