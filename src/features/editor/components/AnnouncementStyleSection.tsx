"use client";

import { useState } from "react";
import Link from "next/link";
import type { AnnouncementStyle } from "@/features/editor/types";
import {
  PRO_STYLES,
  STANDARD_STYLES,
} from "@/features/editor/data/announcementConstants";
import { StyleWireframe } from "@/features/editor/components/AnnouncementWireframes";

interface AnnouncementStyleSectionProps {
  style: AnnouncementStyle;
  previewStyle: AnnouncementStyle | null;
  bgColor: string;
  isProUser: boolean;
  onSelectStyle: (id: AnnouncementStyle) => void;
  onPreviewStyleChange: (style: AnnouncementStyle | null) => void;
}

export function AnnouncementStyleSection({
  style,
  previewStyle,
  bgColor,
  isProUser,
  onSelectStyle,
  onPreviewStyleChange,
}: AnnouncementStyleSectionProps) {
  const isProSelected = PRO_STYLES.some((s) => s.id === style);
  const [styleTier, setStyleTier] = useState<"standard" | "pro">(
    isProSelected ? "pro" : "standard",
  );

  const visibleStyles = styleTier === "pro" ? PRO_STYLES : STANDARD_STYLES;
  const isPreviewingPro = Boolean(previewStyle && !isProUser);
  const previewStyleLabel =
    PRO_STYLES.find((s) => s.id === previewStyle)?.label ?? null;

  return (
    <div className="border-t border-border-subtle pt-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
            03 Â· Announcement Style
          </p>
          <p className="text-sm font-semibold text-text-primary mt-0.5">
            Choose a format
          </p>
        </div>

        <div
          className="inline-flex items-center p-0.5 rounded-lg bg-stone-100 dark:bg-zinc-900"
          role="tablist"
          aria-label="Announcement style tier"
        >
          <button
            type="button"
            role="tab"
            aria-selected={styleTier === "standard"}
            onClick={() => setStyleTier("standard")}
            className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
              styleTier === "standard"
                ? "bg-white dark:bg-zinc-800 text-stone-900 dark:text-white shadow-xs"
                : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
            }`}
          >
            Standard
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={styleTier === "pro"}
            onClick={() => setStyleTier("pro")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
              styleTier === "pro"
                ? "bg-white dark:bg-zinc-800 text-stone-900 dark:text-white shadow-xs"
                : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
            }`}
          >
            <span>Signature Pro</span>
            <span className="rounded-full bg-wine px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blush">
              Pro
            </span>
          </button>
        </div>
      </div>

      {isPreviewingPro && previewStyleLabel && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-wine/20 bg-blush/50 px-3.5 py-2.5 text-xs">
          <p className="text-text-primary">
            Previewing{" "}
            <span className="font-semibold">{previewStyleLabel}</span> Â·
            Upgrade to Pro to publish this style.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onPreviewStyleChange(null)}
              className="rounded-lg px-2 py-1 text-text-muted hover:text-text-primary"
            >
              Back to saved
            </button>
            <Link
              href="/dashboard/settings/payments"
              className="rounded-lg bg-wine px-3 py-1 font-semibold text-blush hover:bg-wine-soft transition-colors"
            >
              Upgrade to Pro
            </Link>
          </div>
        </div>
      )}

      <div
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        role="radiogroup"
        aria-label="Announcement style"
      >
        {visibleStyles.map((opt) => {
          const active = style === opt.id;
          const locked = styleTier === "pro" && !isProUser;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelectStyle(opt.id)}
              className={`relative flex flex-col items-start gap-2 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                active
                  ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
                  : locked
                    ? "border-stone-200 dark:border-zinc-800 bg-stone-50/50 dark:bg-zinc-900/40 hover:border-stone-400 opacity-90"
                    : "border-stone-200 dark:border-zinc-800 hover:border-stone-400 text-stone-700 dark:text-zinc-300"
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-2 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white"
                >
                  âœ“
                </span>
              )}
              {!active && locked && (
                <span className="absolute top-2 right-2 z-10 inline-flex items-center gap-0.5 rounded-full bg-wine px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blush">
                  <svg
                    className="w-2.5 h-2.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  PRO
                </span>
              )}
              <div className="flex h-14 w-full items-center justify-center rounded-lg bg-surface-panel px-2">
                <StyleWireframe
                  style={opt.id}
                  active={active}
                  bgColor={bgColor}
                />
              </div>
              <div className="min-w-0 w-full">
                <span className="block text-xs font-semibold text-text-primary leading-tight">
                  {opt.label}
                </span>
                <span className="mt-0.5 block text-[10px] text-text-muted leading-tight truncate">
                  {opt.desc}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
