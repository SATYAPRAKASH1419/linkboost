import { EmptyStateBox } from "./EmptyStateBox";
import { formatCompactNumber as formatCompact, formatINR } from "@/lib/format";
import type { FunnelStage, SourceRow } from "@/features/analytics/types";

function PlatformBadge({ platform }: { platform: SourceRow["platform"] }) {
  const styles: Record<SourceRow["platform"], string> = {
    instagram: "bg-pink-50 text-pink-700",
    youtube: "bg-red-50 text-red-700",
    whatsapp: "bg-emerald-50 text-emerald-700",
    x: "bg-zinc-100 text-zinc-800",
    direct: "bg-surface-panel text-text-muted",
  };

  const labels: Record<SourceRow["platform"], string> = {
    instagram: "IG",
    youtube: "YT",
    whatsapp: "WA",
    x: "X",
    direct: "DIR",
  };

  return (
    <span
      className={`inline-flex h-5 min-w-7 items-center justify-center rounded px-1.5 font-mono text-[10px] font-semibold ${styles[platform]}`}
    >
      {labels[platform]}
    </span>
  );
}

export function ProfileSourcesAndFunnel({
  sources,
  funnel,
}: {
  sources: SourceRow[];
  funnel: FunnelStage[];
}) {
  return (
    <section className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6 lg:col-span-7">
        <div className="border-b border-border-subtle pb-4">
          <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
            Traffic Sources (<code className="font-mono text-xs">?src=</code>)
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Compare Instagram, YouTube, WhatsApp, and X side by side.
          </p>
        </div>

        {sources.length > 0 ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border-subtle text-[11px] uppercase tracking-wider text-text-muted">
                  <th className="pb-2.5 font-medium">Source Tag</th>
                  <th className="pb-2.5 text-right font-medium">Views</th>
                  <th className="pb-2.5 text-right font-medium">Clicks</th>
                  <th className="pb-2.5 text-right font-medium">Leads</th>
                  <th className="pb-2.5 text-right font-medium">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle font-mono tabular-nums">
                {sources.map((src) => (
                  <tr key={src.tag}>
                    <td className="py-3 pr-3 font-sans">
                      <div className="flex items-center gap-2.5">
                        <PlatformBadge platform={src.platform} />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-text-primary">
                            {src.label}
                          </p>
                          <p className="font-mono text-[11px] text-text-muted">
                            ?src={src.tag}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-right text-text-secondary">
                      {formatCompact(src.views)}
                    </td>
                    <td className="py-3 text-right text-text-secondary">
                      {formatCompact(src.clicks)}
                    </td>
                    <td className="py-3 text-right font-semibold text-text-primary">
                      {formatCompact(src.leads)}
                    </td>
                    <td className="py-3 text-right font-semibold text-text-primary">
                      {formatINR(src.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyStateBox
            title="No source attribution data yet"
            description="Append ?src=ig-reel or ?src=yt-video to your CrowdUp URL to see which channel drives the most leads and sales."
          />
        )}
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6 lg:col-span-5">
        <div className="border-b border-border-subtle pb-4">
          <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
            Conversion Funnel
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            From profile visit to captured lead or completed order.
          </p>
        </div>

        {funnel.length > 0 ? (
          <div className="mt-5 space-y-4">
            {funnel.map((stage) => (
              <div key={stage.label}>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-text-primary">
                    {stage.label}
                  </span>
                  <span className="font-mono tabular-nums text-text-secondary">
                    {formatCompact(stage.count)}{" "}
                    <span className="text-text-muted">
                      ({stage.rateFromStart}%)
                    </span>
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-surface-panel">
                  <div
                    className="h-full rounded-full bg-brand transition-all"
                    style={{ width: `${Math.max(4, stage.rateFromStart)}%` }}
                  />
                </div>
                {stage.dropoffPercent !== undefined && (
                  <p className="mt-1 text-[11px] text-text-muted">
                    {stage.dropoffPercent}% drop-off from previous step
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyStateBox
            title="Funnel awaits first visitors"
            description="Tracks Profile Views ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢ Block Clicks ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢ Gated Form / Checkout Opens ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢ Completed Leads & Orders."
          />
        )}
      </div>
    </section>
  );
}
