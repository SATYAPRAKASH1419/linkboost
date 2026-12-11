"use client";

import { useState } from "react";
import type {
  ProfileAnalyticsData,
  ProfileGranularity,
  ProfileTimeRange,
} from "@/features/analytics/types";
import { ProfileFilterBar } from "./ProfileFilterBar";
import { ProfilePulseStrip } from "./ProfilePulseStrip";
import { ProfileTimelineSection } from "./ProfileTimelineSection";
import { ProfileSourcesAndFunnel } from "./ProfileSourcesAndFunnel";
import { ProfileAudienceSection } from "./ProfileAudienceSection";

interface ProfileAnalyticsViewProps {
  username: string;
  range: ProfileTimeRange;
  onRangeChange: (range: ProfileTimeRange) => void;
  data: ProfileAnalyticsData;
}

export function ProfileAnalyticsView({
  username,
  range,
  onRangeChange,
  data,
}: ProfileAnalyticsViewProps) {
  const [granularity, setGranularity] = useState<ProfileGranularity>("day");

  return (
    <div className="space-y-6">
      <ProfileFilterBar
        range={range}
        granularity={granularity}
        onRangeChange={onRangeChange}
        onGranularityChange={setGranularity}
      />
      <ProfilePulseStrip username={username} data={data} />
      <ProfileTimelineSection
        username={username}
        granularity={granularity}
        timeline={data.timeline}
      />
      <ProfileSourcesAndFunnel sources={data.sources} funnel={data.funnel} />
      <ProfileAudienceSection data={data} />
    </div>
  );
}
