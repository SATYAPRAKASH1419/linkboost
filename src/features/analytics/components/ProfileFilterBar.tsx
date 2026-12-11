import type {
  ProfileGranularity,
  ProfileTimeRange,
} from "@/features/analytics/types";

const TIME_RANGES: { id: ProfileTimeRange; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "7d", label: "7D" },
  { id: "30d", label: "30D" },
  { id: "90d", label: "90D" },
];

const GRANULARITIES: { id: ProfileGranularity; label: string }[] = [
  { id: "hour", label: "Hour" },
  { id: "day", label: "Day" },
  { id: "week", label: "Week" },
  { id: "month", label: "Month" },
];

interface ProfileFilterBarProps {
  range: ProfileTimeRange;
  granularity: ProfileGranularity;
  onRangeChange: (range: ProfileTimeRange) => void;
  onGranularityChange: (granularity: ProfileGranularity) => void;
}

export function ProfileFilterBar({
  range,
  granularity,
  onRangeChange,
  onGranularityChange,
}: ProfileFilterBarProps) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-card px-4 py-3">
      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-surface-panel p-1">
        {TIME_RANGES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onRangeChange(item.id)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              range === item.id
                ? "bg-surface-card text-text-primary shadow-xs"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1 rounded-lg bg-surface-panel p-1">
        {GRANULARITIES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onGranularityChange(item.id)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              granularity === item.id
                ? "bg-surface-card text-text-primary shadow-xs"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
}
