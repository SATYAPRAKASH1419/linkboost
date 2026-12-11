import type { GrowthAnalyticsData } from "@/features/analytics/types";
import { GrowthMilestones } from "./GrowthMilestones";
import { GrowthMomentumSection } from "./GrowthMomentumSection";
import { GrowthTrendSection } from "./GrowthTrendSection";
import { GrowthOffersSection } from "./GrowthOffersSection";

interface GrowthAnalyticsViewProps {
  data: GrowthAnalyticsData;
  hasActiveBlocks: boolean;
}

export function GrowthAnalyticsView({
  data,
  hasActiveBlocks,
}: GrowthAnalyticsViewProps) {
  return (
    <div className="space-y-6">
      <GrowthMilestones data={data} />
      <GrowthMomentumSection data={data} />
      <GrowthTrendSection data={data} />
      <GrowthOffersSection data={data} hasActiveBlocks={hasActiveBlocks} />
    </div>
  );
}
