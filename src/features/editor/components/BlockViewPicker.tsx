"use client";

import type { BlockLayout } from "@/features/editor/types";

interface BlockViewPickerProps {
  value: BlockLayout;
  onChange: (layout: BlockLayout) => void;
  compact?: boolean;
}

export const BLOCK_LAYOUT_OPTIONS: {
  id: BlockLayout;
  label: string;
  hint: string;
}[] = [
  { id: "classic", label: "Classic", hint: "Compact button" },
  { id: "youtube", label: "YouTube 16:9", hint: "Widescreen thumb" },
  { id: "featured", label: "Featured", hint: "Split card" },
  { id: "poster", label: "Poster", hint: "Full visual" },
];

function LayoutWireframe({ id, active }: { id: BlockLayout; active: boolean }) {
  const bar = active ? "bg-ink" : "bg-text-subtle/50";
  const mutedBar = active ? "bg-ink/35" : "bg-text-subtle/30";
  const media = active
    ? "bg-brand/20 border-brand/35"
    : "bg-surface-subtle border-border-subtle";

  if (id === "youtube") {
    return (
      <div className="w-full space-y-1.5">
        <div
          className={`relative h-7 w-full rounded-md border ${media} flex items-center justify-center`}
        >
          <span
            className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${active ? "bg-brand text-white" : "bg-text-muted/60 text-white"}`}
          >
            <svg
              className="w-2 h-2 translate-x-[0.5px]"
              viewBox="0 0 12 12"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M3 2.5v7l6-3.5z" />
            </svg>
          </span>
        </div>
        <div className={`h-1.5 w-3/4 rounded-full ${bar}`} />
      </div>
    );
  }

  if (id === "featured") {
    return (
      <div className="flex w-full items-center gap-2">
        <div className={`h-8 w-8 shrink-0 rounded-md border ${media}`} />
        <div className="flex-1 space-y-1.5">
          <div className={`h-1.5 w-full rounded-full ${bar}`} />
          <div className={`h-1.5 w-2/3 rounded-full ${mutedBar}`} />
        </div>
      </div>
    );
  }

  if (id === "poster") {
    return (
      <div
        className={`relative h-10 w-full rounded-md border ${media} flex items-end p-1.5`}
      >
        <div className="w-full space-y-1">
          <div className={`h-1.5 w-2/3 rounded-full ${bar}`} />
        </div>
      </div>
    );
  }

  // classic
  return (
    <div className="flex w-full items-center gap-1.5 py-2">
      <div className={`h-3.5 w-3.5 shrink-0 rounded-sm border ${media}`} />
      <div className={`h-2 flex-1 rounded-full ${bar}`} />
    </div>
  );
}

export function BlockViewPicker({
  value,
  onChange,
  compact = false,
}: BlockViewPickerProps) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <p
          className={
            compact
              ? "text-[11px] font-medium text-text-secondary"
              : "text-xs font-medium text-text-secondary"
          }
        >
          Block view
        </p>
        <span className="text-[11px] text-text-subtle">
          {BLOCK_LAYOUT_OPTIONS.find((o) => o.id === value)?.hint}
        </span>
      </div>

      <div
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        role="radiogroup"
        aria-label="Block view layout"
      >
        {BLOCK_LAYOUT_OPTIONS.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(opt.id)}
              className={`relative flex flex-col items-start gap-2 rounded-xl border p-2.5 text-left transition-all cursor-pointer active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 ${
                active
                  ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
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
              <div className="flex h-11 w-full items-center justify-center rounded-lg bg-surface-panel px-2">
                <LayoutWireframe id={opt.id} active={active} />
              </div>
              <span className="text-[11px] font-semibold text-text-primary leading-tight">
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
