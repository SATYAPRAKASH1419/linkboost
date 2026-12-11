import { EmptyStateBox } from "./EmptyStateBox";
import { formatCompactNumber as formatCompact } from "@/lib/format";
import type { ProfileAnalyticsData } from "@/features/analytics/types";

function MetricBarRow({
  label,
  valueText,
  barWidthPercent,
  tone = "brand",
}: {
  label: string;
  valueText: string;
  barWidthPercent: number;
  tone?: "brand" | "ink";
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="truncate pr-2 font-medium text-text-primary">
          {label}
        </span>
        <span className="font-mono tabular-nums text-text-muted">
          {valueText}
        </span>
      </div>
      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-surface-panel">
        <div
          className={`h-full rounded-full ${
            tone === "brand" ? "bg-brand" : "bg-ink/80"
          }`}
          style={{ width: `${barWidthPercent}%` }}
        />
      </div>
    </div>
  );
}

export function ProfileAudienceSection({
  data,
}: {
  data: ProfileAnalyticsData;
}) {
  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6">
        <div className="border-b border-border-subtle pb-4">
          <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
            Audience Locations
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Top countries and cities visiting your CrowdUp page.
          </p>
        </div>

        {data.countries.length > 0 ? (
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                Top Countries
              </p>
              {data.countries.map((loc) => (
                <MetricBarRow
                  key={loc.name}
                  label={loc.name}
                  valueText={`${loc.sharePercent}%`}
                  barWidthPercent={loc.sharePercent}
                  tone="ink"
                />
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                Top Cities
              </p>
              {data.cities.map((city) => (
                <MetricBarRow
                  key={city.name}
                  label={city.name}
                  valueText={formatCompact(city.views)}
                  barWidthPercent={Math.min(100, city.sharePercent * 3.5)}
                  tone="brand"
                />
              ))}
            </div>
          </div>
        ) : (
          <EmptyStateBox
            title="No location data recorded yet"
            description="Country and city insights appear automatically once visitors open your page."
          />
        )}
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6">
        <div className="border-b border-border-subtle pb-4">
          <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
            Devices &amp; In-App Browsers
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Know whether visitors open your links inside Instagram, Safari, or
            Desktop.
          </p>
        </div>

        {data.devices.length > 0 ? (
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                Device Type
              </p>
              {data.devices.map((dev) => (
                <MetricBarRow
                  key={dev.label}
                  label={dev.label}
                  valueText={`${dev.sharePercent}%`}
                  barWidthPercent={dev.sharePercent}
                  tone="brand"
                />
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                Browser / App
              </p>
              {data.browsers.map((br) => (
                <MetricBarRow
                  key={br.label}
                  label={br.label}
                  valueText={`${br.sharePercent}%`}
                  barWidthPercent={br.sharePercent}
                  tone="ink"
                />
              ))}
            </div>
          </div>
        ) : (
          <EmptyStateBox
            title="No device telemetry yet"
            description="Breaks down Mobile vs Desktop traffic and detects Instagram / YouTube in-app browsers."
          />
        )}
      </div>
    </section>
  );
}
