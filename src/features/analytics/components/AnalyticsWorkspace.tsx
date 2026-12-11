"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { GrowthAnalyticsView } from "./GrowthAnalyticsView";
import { ProfileAnalyticsView } from "./ProfileAnalyticsView";
import {
  getEmptyGrowthData,
  getEmptyProfileData,
  getSampleGrowthData,
  getSampleProfileData,
} from "@/features/analytics/sampleData";
import type {
  ActiveBlockSummary,
  AnalyticsTab,
  ProfileTimeRange,
} from "@/features/analytics/types";

interface AnalyticsWorkspaceProps {
  username: string;
  activeBlocks: ActiveBlockSummary[];
}

const IS_DEV = process.env.NODE_ENV !== "production";

const TAB_COPY: Record<AnalyticsTab, { title: string; subtitle: string }> = {
  growth: {
    title: "Growth Analytics",
    subtitle:
      "Revenue momentum, conversions, and top-performing Studio blocks.",
  },
  profile: {
    title: "Profile Analytics",
    subtitle: "Traffic sources, click-through rate, and visitor geography.",
  },
};

export function AnalyticsWorkspace({
  username,
  activeBlocks,
}: AnalyticsWorkspaceProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  const activeTab: AnalyticsTab = tabParam === "profile" ? "profile" : "growth";

  const [sampleMode, setSampleMode] = useState(false);
  const [profileRange, setProfileRange] = useState<ProfileTimeRange>("30d");

  function handleTabChange(nextTab: AnalyticsTab) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", nextTab);
    router.replace(`/dashboard/analytics?${params.toString()}`, {
      scroll: false,
    });
  }

  const showSample = IS_DEV && sampleMode;

  const growthData = showSample
    ? getSampleGrowthData(activeBlocks)
    : getEmptyGrowthData(activeBlocks);

  const profileData = showSample
    ? getSampleProfileData(profileRange)
    : getEmptyProfileData();

  const heading = TAB_COPY[activeTab];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-xl font-semibold tracking-tight text-text-primary">
            {heading.title}
          </h1>
          <p className="mt-0.5 text-xs text-text-muted">{heading.subtitle}</p>
        </div>

        {IS_DEV && (
          <button
            type="button"
            onClick={() => setSampleMode((prev) => !prev)}
            aria-pressed={sampleMode}
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              sampleMode
                ? "border-brand/40 bg-brand-muted text-brand"
                : "border-border-subtle bg-surface-card text-text-secondary hover:border-border-default hover:text-text-primary"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                sampleMode ? "bg-brand" : "bg-text-subtle"
              }`}
            />
            {sampleMode ? "Viewing sample data" : "Preview sample data"}
          </button>
        )}
      </div>

      <div
        role="tablist"
        aria-label="Analytics sections"
        className="inline-flex rounded-xl border border-border-subtle bg-surface-panel p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "growth"}
          onClick={() => handleTabChange("growth")}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === "growth"
              ? "bg-[#161514] dark:bg-white text-white dark:text-[#161514] shadow-2xs"
              : "text-text-muted hover:text-text-primary"
          }`}
        >
          Growth Analytics
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "profile"}
          onClick={() => handleTabChange("profile")}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === "profile"
              ? "bg-[#161514] dark:bg-white text-white dark:text-[#161514] shadow-2xs"
              : "text-text-muted hover:text-text-primary"
          }`}
        >
          Profile Analytics
        </button>
      </div>

      {activeTab === "growth" ? (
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
