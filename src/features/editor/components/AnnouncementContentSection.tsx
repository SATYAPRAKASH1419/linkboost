"use client";

import { useState } from "react";
import type {
  AnnouncementSettings,
  AnnouncementStyle,
} from "@/features/editor/types";
import { isValidWebsiteUrl } from "@/lib/format";
import {
  BADGE_OPTIONS,
  PRESET_RIBBONS,
} from "@/features/editor/data/announcementConstants";

interface AnnouncementContentSectionProps {
  text: string;
  badge: AnnouncementSettings["badge"];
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
  const [ctaOpen, setCtaOpen] = useState(() =>
    Boolean(ctaLabel.trim() || ctaUrl.trim()),
  );
  const ctaUrlValid = isValidWebsiteUrl(ctaUrl);

  return (
    <div className="space-y-4 pb-5 border-b border-stone-200/80 dark:border-zinc-800">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="drop-ticker-input"
            className="text-xs font-medium text-stone-700 dark:text-zinc-300"
          >
            Announcement message
          </label>
          <span className="font-mono-tabular text-[11px] text-stone-400">
            {text.length}/80
          </span>
        </div>
        <input
          id="drop-ticker-input"
          type="text"
          maxLength={80}
          value={text}
          onChange={(e) => onChange({ text: e.target.value })}
          placeholder="NEW DROP Â· 1:1 BOOKINGS OPEN Â·"
          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-xs font-medium text-stone-900 dark:text-stone-100 focus:outline-none focus:border-rose-600"
        />

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {PRESET_RIBBONS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onChange({ text: preset, enabled: true })}
              className="text-[10px] px-2 py-1 rounded-lg bg-stone-100 dark:bg-zinc-900 text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white transition-colors cursor-pointer text-left"
            >
              {preset.replace(/ Â·$/, "")}
            </button>
          ))}
        </div>
      </div>

      {style !== "marquee" && (
        <div className="space-y-1.5 pt-2">
          <p className="text-xs font-medium text-stone-700 dark:text-zinc-300">
            Lead badge
          </p>
          <div
            className="flex flex-wrap gap-1.5"
            role="radiogroup"
            aria-label="Announcement badge"
          >
            {BADGE_OPTIONS.map((b) => {
              const active = badge === b;
              return (
                <button
                  key={b}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChange({ badge: b })}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                    active
                      ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
                      : "bg-stone-100 dark:bg-zinc-900 text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
                  }`}
                >
                  {b === "none" ? "None" : b}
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
            {ctaOpen ? "Hide" : ctaLabel.trim() ? ctaLabel.trim() : "Add link"}
          </span>
        </button>

        {ctaOpen && (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="announcement-cta-label"
                className="block text-[11px] font-medium text-text-muted mb-1"
              >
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
              <label
                htmlFor="announcement-cta-url"
                className="block text-[11px] font-medium text-text-muted mb-1"
              >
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
                  ctaUrlValid
                    ? "border-border-default focus:border-ink"
                    : "border-brand focus:border-brand"
                }`}
              />
              {!ctaUrlValid && (
                <p className="mt-1 text-[11px] text-brand">
                  Enter a valid http:// or https:// URL.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
