"use client";

import { useState } from "react";
import { AnalyticsChart } from "./AnalyticsChart";
import { EmptyStateBox } from "./EmptyStateBox";
import { formatCompactNumber as formatCompact } from "@/lib/format";
import { getPublicProfileUrl } from "@/constants/config";
import type {
  ProfileGranularity,
  TrendPoint,
} from "@/features/analytics/types";

const QUICK_SOURCE_TAGS = [
  { tag: "ig-reel", label: "Instagram" },
  { tag: "yt-video", label: "YouTube" },
  { tag: "wa-dm", label: "WhatsApp" },
  { tag: "x-post", label: "X" },
];

export function ProfileTimelineSection({
  username,
  granularity,
  timeline,
}: {
  username: string;
  granularity: ProfileGranularity;
  timeline: TrendPoint[];
}) {
  const [copiedTag, setCopiedTag] = useState<string | null>(null);

  const pageUrl = getPublicProfileUrl(username);

  async function copyTaggedLink(tag: string) {
    try {
      await navigator.clipboard.writeText(`${pageUrl}?src=${tag}`);
      setCopiedTag(tag);
      setTimeout(() => setCopiedTag(null), 1600);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
        <div>
          <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
            Profile Views &amp; Block Clicks
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Grouped by {granularity} for the selected window.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Ready for live events
        </span>
      </div>

      <div className="mt-5">
        {timeline.length > 0 ? (
          <AnalyticsChart
            data={timeline}
            primaryLabel="Profile Views"
            secondaryLabel="Block Clicks"
            formatPrimary={formatCompact}
            formatSecondary={formatCompact}
          />
        ) : (
          <EmptyStateBox
            className="mt-0"
            title="No profile visits recorded in this window"
            description="Share a tagged link in your bio or stories to start tracking hourly and daily traffic."
          >
            <div className="flex flex-wrap items-center justify-center gap-2">
              {QUICK_SOURCE_TAGS.map((item) => (
                <button
                  key={item.tag}
                  type="button"
                  onClick={() => copyTaggedLink(item.tag)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-default bg-surface-card px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-brand/50 hover:text-brand"
                >
                  <span>{item.label}</span>
                  <code className="font-mono text-[11px] text-text-muted">
                    ?src={item.tag}
                  </code>
                  {copiedTag === item.tag && (
                    <span className="text-[10px] font-semibold text-emerald-600">
                      Copied
                    </span>
                  )}
                </button>
              ))}
            </div>
          </EmptyStateBox>
        )}
      </div>
    </section>
  );
}
