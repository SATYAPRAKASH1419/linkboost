"use client";

import { useState } from "react";
import Link from "next/link";
import { AnalyticsChart } from "./AnalyticsChart";
import { EmptyStateBox } from "./EmptyStateBox";
import { formatCompactNumber as formatCompact, formatINR } from "@/lib/format";
import type {
  GrowthAnalyticsData,
  GrowthTrendGranularity,
} from "@/features/analytics/types";

export function GrowthTrendSection({ data }: { data: GrowthAnalyticsData }) {
  const [granularity, setGranularity] =
    useState<GrowthTrendGranularity>("daily");

  const trendPoints = data.trend[granularity];

  return (
    <section className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
            Revenue &amp; Conversion Trend
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Track direct earnings alongside total orders and captured leads.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-border-subtle bg-surface-panel p-0.5 text-xs font-medium">
          {(["daily", "weekly", "monthly"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setGranularity(item)}
              className={`rounded-md px-3 py-1.5 capitalize transition-colors ${
                granularity === item
                  ? "bg-surface-card text-text-primary shadow-xs"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        {trendPoints.length > 0 ? (
          <AnalyticsChart
            data={trendPoints}
            primaryLabel="Direct Revenue"
            secondaryLabel="Orders & Leads"
            formatPrimary={formatINR}
            formatSecondary={formatCompact}
          />
        ) : (
          <EmptyStateBox
            className="mt-0"
            title="No revenue or conversion trend recorded yet"
            description="Connect your UPI or checkout link in Payments and publish a digital product, booking, or gated PDF block to see daily growth."
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href="/dashboard/settings/payments"
                className="inline-flex h-8 items-center justify-center rounded-lg bg-brand px-3.5 text-xs font-medium text-white transition-colors hover:bg-brand-hover"
              >
                Setup Payments
              </Link>
              <Link
                href="/dashboard/editor"
                className="inline-flex h-8 items-center justify-center rounded-lg border border-border-default bg-surface-card px-3.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-panel"
              >
                Open Page Studio
              </Link>
            </div>
          </EmptyStateBox>
        )}
      </div>
    </section>
  );
}
