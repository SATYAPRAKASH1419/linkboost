'use client';

interface StorageUsageBarProps {
  usedMb: number;
  limitMb: number;
}

/** Visual storage usage bar. */
export function StorageUsageBar({ usedMb, limitMb }: StorageUsageBarProps) {
  const pct = Math.min((usedMb / limitMb) * 100, 100);
  const warn = pct > 80;

  return (
    <div className="px-6 py-4">
      <div className="flex items-center justify-between text-xs text-text-muted">
        <span>Storage used</span>
        <span className={warn ? 'text-brand font-medium' : ''}>
          {usedMb.toFixed(1)} MB of {limitMb} MB
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-panel">
        <div
          className={`h-full rounded-full transition-all ${warn ? 'bg-brand' : 'bg-text-muted'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
