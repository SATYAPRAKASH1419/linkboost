"use client";

import { useState } from "react";
import Link from "next/link";
import { EmptyStateBox } from "./EmptyStateBox";
import { formatCompactNumber as formatCompact, formatINR } from "@/lib/format";
import type {
  GrowthAnalyticsData,
  GrowthPeriodFilter,
} from "@/features/analytics/types";

export function GrowthOffersSection({
  data,
  hasActiveBlocks,
}: {
  data: GrowthAnalyticsData;
  hasActiveBlocks: boolean;
}) {
  const [typeFilter, setTypeFilter] = useState<GrowthPeriodFilter>("lifetime");

  const typeRows = data.revenueByType[typeFilter];
  const maxOfferRevenue = Math.max(
    1,
    ...data.topOffers.map((item) => item.revenue),
  );

  return (
    <section className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6 lg:col-span-7">
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle pb-4">
          <div>
            <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
              Top Performing Blocks &amp; Offers
            </h2>
            <p className="mt-0.5 text-xs text-text-muted">
              Ranked by clicks, captured leads, and direct checkout revenue.
            </p>
          </div>
          <Link
            href="/dashboard/editor"
            className="text-xs font-medium text-brand hover:underline"
          >
            Manage blocks
          </Link>
        </div>

        {data.topOffers.length > 0 ? (
          <div className="mt-4 divide-y divide-border-subtle">
            {data.topOffers.map((offer) => (
              <div
                key={offer.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-text-primary">
                      {offer.title}
                    </p>
                    <span className="shrink-0 rounded-md bg-surface-panel px-2 py-0.5 text-[11px] font-medium text-text-muted">
                      {offer.kindLabel}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-surface-panel">
                    <div
                      className="h-full rounded-full bg-brand transition-all"
                      style={{
                        width: `${
                          offer.revenue > 0
                            ? Math.max(
                                8,
                                (offer.revenue / maxOfferRevenue) * 100,
                              )
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-5 font-mono text-xs tabular-nums">
                  <div className="text-right">
                    <p className="text-[10px] uppercase text-text-muted">
                      Clicks
                    </p>
                    <p className="font-semibold text-text-primary">
                      {formatCompact(offer.clicks)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase text-text-muted">
                      Conv.
                    </p>
                    <p className="font-semibold text-text-primary">
                      {formatCompact(offer.conversions)}
                    </p>
                  </div>
                  <div className="min-w-[72px] text-right">
                    <p className="text-[10px] uppercase text-text-muted">
                      Revenue
                    </p>
                    <p className="font-semibold text-text-primary">
                      {formatINR(offer.revenue)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyStateBox
            title={
              hasActiveBlocks
                ? "No offer activity yet"
                : "No blocks published yet"
            }
            description="Add digital products, 1:1 coaching, courses, or gated PDFs in Page Studio to track per-block conversions."
          />
        )}
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
          <div>
            <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
              Revenue by Offer Type
            </h2>
            <p className="mt-0.5 text-xs text-text-muted">
              Breakdown across your CrowdUp commerce blocks.
            </p>
          </div>

          <select
            aria-label="Offer type period"
            value={typeFilter}
            onChange={(e) =>
              setTypeFilter(e.target.value as GrowthPeriodFilter)
            }
            className="h-8 rounded-lg border border-border-subtle bg-surface-panel px-2.5 text-xs font-medium text-text-primary focus:border-brand focus:outline-none"
          >
            <option value="lifetime">Lifetime</option>
            <option value="30d">Last 30 days</option>
            <option value="7d">Last 7 days</option>
          </select>
        </div>

        {typeRows.length > 0 ? (
          <div className="mt-5 space-y-4">
            {typeRows.map((row) => (
              <div key={row.type}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-text-primary">
                    {row.type}
                  </span>
                  <span className="font-mono tabular-nums text-text-secondary">
                    {formatINR(row.revenue)}{" "}
                    <span className="text-text-muted">
                      ({row.sharePercent}%)
                    </span>
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-panel">
                  <div
                    className="h-full rounded-full bg-brand"
                    style={{ width: `${row.sharePercent}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-text-muted">
                  {formatCompact(row.orders)} completed orders
                </p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyStateBox
            title="No offer type revenue yet"
            description="Once buyers check out via your UPI or payment gateway links, revenue splits by Courses, Coaching, Digital Products, and Bundles appear here."
          />
        )}
      </div>
    </section>
  );
}
