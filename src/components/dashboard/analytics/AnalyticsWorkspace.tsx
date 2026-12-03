'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { GrowthAnalyticsView } from './growth/GrowthAnalyticsView';
import { ProfileAnalyticsView } from './profile/ProfileAnalyticsView';
import {
  getEmptyGrowthData,
  getEmptyProfileData,
  getSampleGrowthData,
  getSampleProfileData,
} from './sampleData';
import type {
  ActiveBlockSummary,
  AnalyticsTab,
  ProfileTimeRange,
} from './types';

interface AnalyticsWorkspaceProps {
  username: string;
  activeBlocks: ActiveBlockSummary[];
}

export function AnalyticsWorkspace({
  username,
  activeBlocks,
}: AnalyticsWorkspaceProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');

  const activeTab: AnalyticsTab = tabParam === 'profile' ? 'profile' : 'growth';

  const [sampleMode, setSampleMode] = useState(false);
  const [profileRange, setProfileRange] = useState<ProfileTimeRange>('30d');

  function handleTabChange(nextTab: AnalyticsTab) {
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', nextTab);
    router.replace(`/dashboard/analytics?${params.toString()}`, { scroll: false });
  }

  const growthData = sampleMode
    ? getSampleGrowthData()
    : getEmptyGrowthData(activeBlocks);

  const profileData = sampleMode
    ? getSampleProfileData(profileRange)
    : getEmptyProfileData();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Analytics sections"
          className="inline-flex rounded-xl border border-border-subtle bg-surface-card p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'growth'}
            onClick={() => handleTabChange('growth')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === 'growth'
                ? 'bg-ink text-white'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Growth Analytics
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'profile'}
            onClick={() => handleTabChange('profile')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === 'profile'
                ? 'bg-ink text-white'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Profile Analytics
          </button>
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

      {activeTab === 'growth' ? (
        <GrowthAnalyticsView
          data={growthData}
          hasActiveBlocks={activeBlocks.length > 0}
        />
      ) : (
        <ProfileAnalyticsView
          username={username}
          range={profileRange}
          onRangeChange={setProfileRange}
          data={profileData}
        />
      )}
    </div>
  );
}
