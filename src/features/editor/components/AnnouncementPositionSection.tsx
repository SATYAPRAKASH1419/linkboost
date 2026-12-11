"use client";

import type {
  AnnouncementSettings,
  AnnouncementStyle,
} from "@/features/editor/types";
import { ANNOUNCEMENT_POSITIONS } from "@/features/editor/data/announcementConstants";
import { PositionWireframe } from "@/features/editor/components/AnnouncementWireframes";

interface AnnouncementPositionSectionProps {
  position: AnnouncementSettings["position"];
  style: AnnouncementStyle;
  align: AnnouncementSettings["align"];
  bgColor: string;
  onChange: (patch: Partial<AnnouncementSettings>) => void;
}

export function AnnouncementPositionSection({
  position,
  style,
  align,
  bgColor,
  onChange,
}: AnnouncementPositionSectionProps) {
  return (
    <div className="border-t border-border-subtle pt-6 space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
          04 Â· Positioning &amp; Motion
        </p>
        <p className="text-sm font-semibold text-text-primary mt-0.5">
          Placement on page
        </p>
      </div>

      <div
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
        role="radiogroup"
        aria-label="Announcement position"
      >
        {ANNOUNCEMENT_POSITIONS.map((pos) => {
          const active = position === pos.id;
          return (
            <button
              key={pos.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange({ position: pos.id })}
              className={`relative flex items-center gap-3 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                active
                  ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
                  : "border-stone-200 dark:border-zinc-800 hover:border-stone-400 text-stone-700 dark:text-zinc-300"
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

      {style !== "marquee" && style !== "pill" && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-card px-3.5 py-2.5">
          <span className="text-xs font-medium text-text-primary">
            Content alignment
          </span>
          <div className="inline-flex items-center p-0.5 rounded-lg bg-stone-100 dark:bg-zinc-900">
            {(["left", "center"] as const).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => onChange({ align: a })}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium capitalize cursor-pointer transition-colors ${
                  align === a
                    ? "bg-white dark:bg-zinc-800 text-stone-900 dark:text-white shadow-xs"
                    : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
