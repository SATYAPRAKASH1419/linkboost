import { formatCompact, formatINR } from '../formatters';
import type { ProfileAnalyticsData } from '../types';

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
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Profile Views
        </p>
        <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
          {formatCompact(data.views)}
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Visits to /{username || 'your-handle'}
        </p>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Block Clicks
        </p>
        <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
          {formatCompact(data.clicks)}
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Links, products &amp; embeds tapped
        </p>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Click-Through Rate
        </p>
        <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
          {data.ctr}%
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Clicks per profile visit
        </p>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Leads &amp; Sales
        </p>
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
