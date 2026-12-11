import { Eye, MousePointerClick, TrendingUp, Users } from "lucide-react";
import { formatCompactNumber as formatCompact, formatINR } from "@/lib/format";
import type { ProfileAnalyticsData } from "@/features/analytics/types";

export function ProfilePulseStrip({
  username,
  data,
}: {
  username: string;
  data: ProfileAnalyticsData;
}) {
  return (
    <section className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-xl border border-border-subtle bg-surface-card p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Profile Views
          </p>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-panel text-text-muted">
            <Eye className="w-3.5 h-3.5" />
          </span>
        </div>
        <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
          {formatCompact(data.views)}
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Visits to /{username || "your-handle"}
        </p>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Block Clicks
          </p>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-panel text-text-muted">
            <MousePointerClick className="w-3.5 h-3.5" />
          </span>
        </div>
        <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
          {formatCompact(data.clicks)}
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Links, products &amp; embeds tapped
        </p>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Click-Through Rate
          </p>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-panel text-text-muted">
            <TrendingUp className="w-3.5 h-3.5" />
          </span>
        </div>
        <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
          {data.ctr}%
        </p>
        <p className="mt-1 text-xs text-text-muted">Clicks per profile visit</p>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Leads &amp; Sales
          </p>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-panel text-text-muted">
            <Users className="w-3.5 h-3.5" />
          </span>
        </div>
        <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
          {formatCompact(data.leadsAndSales)}
        </p>
        <p className="mt-1 font-mono text-xs text-text-muted tabular-nums">
          {formatINR(data.earnings)} direct earnings
        </p>
      </div>
    </section>
  );
}
