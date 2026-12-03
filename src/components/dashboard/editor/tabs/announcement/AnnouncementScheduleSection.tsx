'use client';

import type { AnnouncementSettings } from '../../types';

interface AnnouncementScheduleSectionProps {
  scheduleEnabled: boolean;
  startsAt: string;
  endsAt: string;
  onChange: (patch: Partial<AnnouncementSettings>) => void;
}

export function AnnouncementScheduleSection({
  scheduleEnabled,
  startsAt,
  endsAt,
  onChange,
}: AnnouncementScheduleSectionProps) {
  const scheduleRangeInvalid = Boolean(
    scheduleEnabled &&
      startsAt &&
      endsAt &&
      !Number.isNaN(new Date(startsAt).getTime()) &&
      !Number.isNaN(new Date(endsAt).getTime()) &&
      new Date(endsAt) <= new Date(startsAt),
  );

  const scheduleStatus = (() => {
    if (!scheduleEnabled) return null;
    const now = new Date();
    const start = startsAt ? new Date(startsAt) : null;
    const end = endsAt ? new Date(endsAt) : null;
    if (scheduleRangeInvalid) return { label: 'Invalid date range', tone: 'error' as const };
    if (start && !Number.isNaN(start.getTime()) && now < start) {
      return {
        label: `Scheduled · Hidden until ${start.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}`,
        tone: 'pending' as const,
      };
    }
    if (end && !Number.isNaN(end.getTime()) && now > end) {
      return { label: 'Ended · Hidden on public page', tone: 'muted' as const };
    }
    if (start || end) {
      return { label: 'Active now', tone: 'active' as const };
    }
    return { label: 'Always active (no dates set)', tone: 'muted' as const };
  })();

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface-card p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
            02 · Schedule
          </p>
          <p className="text-sm font-semibold text-text-primary mt-0.5">
            Start &amp; end date/time
          </p>
          <p className="text-[11px] text-text-muted mt-0.5">
            Automatically show and hide this announcement during a date window.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={scheduleEnabled}
          aria-label="Schedule announcement start and end time"
          onClick={() => onChange({ scheduleEnabled: !scheduleEnabled })}
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
            scheduleEnabled ? 'bg-ink' : 'bg-border-default'
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
              scheduleEnabled ? 'translate-x-4.5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {scheduleEnabled && (
        <div className="space-y-3 border-t border-border-subtle pt-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="announcement-starts-at" className="text-[11px] font-medium text-text-secondary">
                  Start date &amp; time
                </label>
                {startsAt && (
                  <button
                    type="button"
                    onClick={() => onChange({ startsAt: '' })}
                    className="text-[10px] font-medium text-text-muted hover:text-text-primary underline underline-offset-2"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                id="announcement-starts-at"
                type="datetime-local"
                value={startsAt}
                onChange={(e) => onChange({ startsAt: e.target.value })}
                className="h-9 w-full rounded-xl border border-border-default bg-surface-panel/40 px-3 text-xs text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="announcement-ends-at" className="text-[11px] font-medium text-text-secondary">
                  End date &amp; time
                </label>
                {endsAt && (
                  <button
                    type="button"
                    onClick={() => onChange({ endsAt: '' })}
                    className="text-[10px] font-medium text-text-muted hover:text-text-primary underline underline-offset-2"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                id="announcement-ends-at"
                type="datetime-local"
                value={endsAt}
                min={startsAt || undefined}
                onChange={(e) => onChange({ endsAt: e.target.value })}
                aria-invalid={scheduleRangeInvalid}
                className={`h-9 w-full rounded-xl border bg-surface-panel/40 px-3 text-xs text-text-primary focus:bg-surface-card focus:outline-none ${
                  scheduleRangeInvalid
                    ? 'border-brand focus:border-brand'
                    : 'border-border-default focus:border-ink'
                }`}
              />
            </div>
          </div>

          {scheduleRangeInvalid ? (
            <p role="alert" className="text-[11px] text-brand">
              End date &amp; time must be after start date &amp; time.
            </p>
          ) : (
            scheduleStatus && (
              <p
                className={`text-[11px] font-medium ${
                  scheduleStatus.tone === 'active'
                    ? 'text-emerald-700'
                    : scheduleStatus.tone === 'pending'
                      ? 'text-amber-700'
                      : 'text-text-muted'
                }`}
              >
                {scheduleStatus.label}
              </p>
            )
          )}
        </div>
      )}
    </div>
  );
}
