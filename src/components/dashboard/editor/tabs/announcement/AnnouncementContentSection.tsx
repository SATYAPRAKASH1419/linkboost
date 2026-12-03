'use client';

import { useState } from 'react';
import type { AnnouncementSettings, AnnouncementStyle } from '../../types';
import { BADGE_OPTIONS, isValidCtaUrl, PRESET_RIBBONS } from './announcementConstants';

interface AnnouncementContentSectionProps {
  text: string;
  badge: AnnouncementSettings['badge'];
  ctaLabel: string;
  ctaUrl: string;
  style: AnnouncementStyle;
  onChange: (patch: Partial<AnnouncementSettings>) => void;
}

export function AnnouncementContentSection({
  text,
  badge,
  ctaLabel,
  ctaUrl,
  style,
  onChange,
}: AnnouncementContentSectionProps) {
  const [ctaOpen, setCtaOpen] = useState(
    () => Boolean(ctaLabel.trim() || ctaUrl.trim()),
  );
  const ctaUrlValid = isValidCtaUrl(ctaUrl);

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface-card p-4 sm:p-5 space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
        01 · Content &amp; Action
      </p>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="drop-ticker-input" className="text-xs font-medium text-text-secondary">
            Announcement message
          </label>
          <span className="font-mono text-[11px] text-text-subtle">{text.length}/80</span>
        </div>
        <input
          id="drop-ticker-input"
          type="text"
          maxLength={80}
          value={text}
          onChange={(e) => onChange({ text: e.target.value })}
          placeholder="NEW DROP · 1:1 BOOKINGS OPEN ·"
          className="h-10 w-full rounded-xl border border-border-default bg-surface-panel/40 px-3 text-sm text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none transition-colors"
        />

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {PRESET_RIBBONS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onChange({ text: preset, enabled: true })}
              className="rounded-lg border border-border-subtle bg-surface-panel/60 px-2.5 py-1 text-[11px] font-medium text-text-secondary hover:border-border-default hover:text-text-primary transition-colors"
            >
              {preset.replace(/ ·$/, '')}
            </button>
          ))}
        </div>
      </div>

      {style !== 'marquee' && (
        <div className="space-y-1.5 border-t border-border-subtle pt-3.5">
          <p className="text-xs font-medium text-text-secondary">Badge label</p>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Announcement badge">
            {BADGE_OPTIONS.map((b) => {
              const active = badge === b;
              return (
                <button
                  key={b}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChange({ badge: b })}
                  className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-border-subtle bg-surface-panel text-text-secondary hover:border-border-default hover:text-text-primary'
                  }`}
                >
                  {b === 'none' ? 'None' : b}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="border-t border-border-subtle pt-3.5">
        <button
          type="button"
          aria-expanded={ctaOpen}
          onClick={() => setCtaOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-2 text-left text-xs font-medium text-text-primary hover:text-brand transition-colors"
        >
          <span>Optional link button (CTA)</span>
          <span className="text-[11px] text-text-muted">
            {ctaOpen ? 'Hide' : ctaLabel.trim() ? ctaLabel.trim() : 'Add link'}
          </span>
        </button>

        {ctaOpen && (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="announcement-cta-label" className="block text-[11px] font-medium text-text-muted mb-1">
                Button label
              </label>
              <input
                id="announcement-cta-label"
                type="text"
                maxLength={20}
                value={ctaLabel}
                onChange={(e) => onChange({ ctaLabel: e.target.value })}
                placeholder="e.g. Shop drop"
                className="h-9 w-full rounded-xl border border-border-default bg-surface-panel/40 px-3 text-xs text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="announcement-cta-url" className="block text-[11px] font-medium text-text-muted mb-1">
                Destination URL
              </label>
              <input
                id="announcement-cta-url"
                type="url"
                maxLength={160}
                value={ctaUrl}
                onChange={(e) => onChange({ ctaUrl: e.target.value })}
                placeholder="https://yourdomain.com/drop"
                aria-invalid={!ctaUrlValid}
                className={`h-9 w-full rounded-xl border bg-surface-panel/40 px-3 text-xs text-text-primary focus:bg-surface-card focus:outline-none ${
                  ctaUrlValid ? 'border-border-default focus:border-ink' : 'border-brand focus:border-brand'
                }`}
              />
              {!ctaUrlValid && (
                <p className="mt-1 text-[11px] text-brand">Enter a valid http:// or https:// URL.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
