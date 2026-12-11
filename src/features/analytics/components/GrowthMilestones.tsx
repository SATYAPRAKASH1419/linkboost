import { formatCompactNumber as formatCompact, formatINR } from "@/lib/format";
import type { GrowthAnalyticsData } from "@/features/analytics/types";

export function GrowthMilestones({ data }: { data: GrowthAnalyticsData }) {
  return (
    <section className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
      <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Direct Revenue
          </p>
          <span className="rounded-full bg-brand-muted px-2 py-0.5 text-[10px] font-semibold text-brand">
            0% fee
          </span>
        </div>
        <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
          {formatINR(data.directRevenue)}
        </p>
        <p className="mt-1 text-xs text-text-muted">
          UPI &amp; direct checkout links
        </p>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Orders &amp; Bookings
        </p>
        <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
          {formatCompact(data.ordersAndBookings)}
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Products, courses &amp; 1:1 calls
        </p>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Leads Captured
        </p>
        <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
          {formatCompact(data.leadsCaptured)}
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Gated PDFs &amp; email signups
        </p>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Top Performing Offer
        </p>
        <p className="mt-2 truncate font-display text-base font-semibold tracking-tight text-text-primary">
          {data.topOfferTitle}
        </p>
        <p className="mt-1 truncate text-xs text-text-muted">
          {data.topOfferDetail}
        </p>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Best Month
        </p>
        <p className="mt-2 font-mono text-xl font-semibold tracking-tight text-text-primary">
          {data.bestMonthLabel}
        </p>
        <p className="mt-1 truncate text-xs text-text-muted">
          {data.bestMonthDetail}
        </p>
      </div>
    </section>
  );
}
