import { formatCompactNumber as formatCompact, formatINR } from "@/lib/format";
import type {
  GrowthAnalyticsData,
  MomentumMetric,
} from "@/features/analytics/types";

function MomentumCard({
  title,
  metric,
  periodLabel,
  previousLabel,
}: {
  title: string;
  metric: MomentumMetric;
  periodLabel: string;
  previousLabel: string;
}) {
  const formatVal = (val: number) =>
    metric.isCurrency
      ? formatINR(Math.round(val))
      : formatCompact(Math.round(val * 10) / 10);

  const isPositive = metric.deltaPercent > 0;

  return (
    <div className="rounded-xl border border-border-subtle bg-surface-card p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          {title}
        </p>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
            isPositive
              ? "bg-emerald-50 text-emerald-700"
              : "bg-surface-panel text-text-muted"
          }`}
        >
          {isPositive ? "ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬Ëœ" : "ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢"}{" "}
          {metric.deltaPercent.toFixed(1)}%
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-text-muted">
            {periodLabel} (
            {metric.isCurrency
              ? formatINR(metric.currentTotal)
              : formatCompact(metric.currentTotal)}
            )
          </p>
          <p className="mt-1 font-mono text-xl font-semibold tracking-tight text-text-primary tabular-nums">
            {formatVal(metric.currentPerDay)}
            <span className="text-xs font-normal text-text-muted">/day</span>
          </p>
        </div>

        <div className="border-l border-border-subtle pl-4">
          <p className="text-xs text-text-muted">
            {previousLabel} (
            {metric.isCurrency
              ? formatINR(metric.previousTotal)
              : formatCompact(metric.previousTotal)}
            )
          </p>
          <p className="mt-1 font-mono text-xl font-semibold tracking-tight text-text-secondary tabular-nums">
            {formatVal(metric.previousPerDay)}
            <span className="text-xs font-normal text-text-muted">/day</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function GrowthMomentumSection({ data }: { data: GrowthAnalyticsData }) {
  return (
    <section className="space-y-4">
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold text-text-primary">
            Weekly Momentum
          </h2>
          <span className="text-xs text-text-muted">
            7-day pace vs previous week
          </span>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <MomentumCard
            title="Revenue Pace"
            metric={data.weeklyRevenue}
            periodLabel="This week"
            previousLabel="Last week"
          />
          <MomentumCard
            title="Orders & Leads Pace"
            metric={data.weeklyConversions}
            periodLabel="This week"
            previousLabel="Last week"
          />
        </div>
      </div>

      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold text-text-primary">
            Monthly Momentum
          </h2>
          <span className="text-xs text-text-muted">
            30-day pace vs previous month
          </span>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <MomentumCard
            title="Revenue Pace"
            metric={data.monthlyRevenue}
            periodLabel="This month"
            previousLabel="Last month"
          />
          <MomentumCard
            title="Orders & Leads Pace"
            metric={data.monthlyConversions}
            periodLabel="This month"
            previousLabel="Last month"
          />
        </div>
      </div>
    </section>
  );
}
