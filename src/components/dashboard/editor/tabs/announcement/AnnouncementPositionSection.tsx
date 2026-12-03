'use client';

import type {
  AnnouncementSettings,
  AnnouncementSpeed,
  AnnouncementStyle,
} from '../../types';
import { ANNOUNCEMENT_POSITIONS } from './announcementConstants';
import { PositionWireframe } from './AnnouncementWireframes';

interface AnnouncementPositionSectionProps {
  position: AnnouncementSettings['position'];
  style: AnnouncementStyle;
  speed: AnnouncementSpeed;
  align: AnnouncementSettings['align'];
  bgColor: string;
  onChange: (patch: Partial<AnnouncementSettings>) => void;
}

export function AnnouncementPositionSection({
  position,
  style,
  speed,
  align,
  bgColor,
  onChange,
}: AnnouncementPositionSectionProps) {
  return (
    <div className="border-t border-border-subtle pt-6 space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
          04 · Positioning &amp; Motion
        </p>
        <p className="text-sm font-semibold text-text-primary mt-0.5">Placement on page</p>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label="Announcement position">
        {ANNOUNCEMENT_POSITIONS.map((pos) => {
          const active = position === pos.id;
          return (
            <button
              key={pos.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange({ position: pos.id })}
              className={`relative flex items-center gap-3 rounded-xl border p-3 text-left transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                active
                  ? 'border-ink bg-surface-card ring-1 ring-ink'
                  : 'border-border-subtle bg-surface-card hover:border-border-default'
              }`}
            >
              <PositionWireframe position={pos.id} bgColor={bgColor} />
              <div className="min-w-0 flex-1">
                <span className="block text-xs font-semibold text-text-primary leading-tight">
                  {pos.label}
                </span>
                <span className="mt-0.5 block text-[11px] text-text-muted leading-tight">
                  {pos.desc}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {style === 'marquee' ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-card px-3.5 py-2.5">
          <span className="text-xs font-medium text-text-primary">Scroll speed</span>
          <div className="inline-flex items-center gap-1 rounded-lg bg-surface-panel p-0.5 border border-border-subtle">
            {(['slow', 'normal', 'fast'] as AnnouncementSpeed[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onChange({ speed: s })}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-all ${
                  speed === s
                    ? 'bg-surface-card text-text-primary shadow-xs'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : (
        style !== 'pill' && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-card px-3.5 py-2.5">
            <span className="text-xs font-medium text-text-primary">Content alignment</span>
            <div className="inline-flex items-center gap-1 rounded-lg bg-surface-panel p-0.5 border border-border-subtle">
              {(['left', 'center'] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => onChange({ align: a })}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-all ${
                    align === a
                      ? 'bg-surface-card text-text-primary shadow-xs'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
