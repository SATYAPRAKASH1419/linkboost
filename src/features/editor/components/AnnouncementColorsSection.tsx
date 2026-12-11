"use client";

import { useState } from "react";
import { ColorPill } from "@/features/editor/components/EditorIcons";
import type { AnnouncementSettings } from "@/features/editor/types";
import {
  GRADIENT_COLOR_PRESETS,
  SOLID_COLOR_PRESETS,
} from "@/features/editor/data/announcementConstants";

interface AnnouncementColorsSectionProps {
  bgColor: string;
  bgGradient: string | null;
  textColor: string;
  onChange: (patch: Partial<AnnouncementSettings>) => void;
}

export function AnnouncementColorsSection({
  bgColor,
  bgGradient,
  textColor,
  onChange,
}: AnnouncementColorsSectionProps) {
  const [customGradStart, setCustomGradStart] = useState("#5C0F1B");
  const [customGradEnd, setCustomGradEnd] = useState("#E23744");

  return (
    <div className="border-t border-border-subtle pt-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
            05 Â· Colors
          </p>
          <p className="text-sm font-semibold text-text-primary mt-0.5">
            Solid &amp; gradient palettes
          </p>
        </div>
        <div
          className="inline-flex items-center p-0.5 rounded-lg bg-stone-100 dark:bg-zinc-900"
          role="radiogroup"
          aria-label="Background fill mode"
        >
          <button
            type="button"
            role="radio"
            aria-checked={!bgGradient}
            onClick={() => onChange({ bgGradient: null })}
            className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
              !bgGradient
                ? "bg-white dark:bg-zinc-800 text-stone-900 dark:text-white shadow-xs"
                : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
            }`}
          >
            Solid
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={Boolean(bgGradient)}
            onClick={() =>
              onChange({
                bgGradient: `linear-gradient(90deg, ${customGradStart} 0%, ${customGradEnd} 100%)`,
              })
            }
            className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
              bgGradient
                ? "bg-white dark:bg-zinc-800 text-stone-900 dark:text-white shadow-xs"
                : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
            }`}
          >
            Gradient
          </button>
        </div>
      </div>

      {!bgGradient ? (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-text-secondary">
              Solid combinations
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SOLID_COLOR_PRESETS.map((preset) => {
                const active =
                  bgColor.toLowerCase() === preset.bg.toLowerCase();
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() =>
                      onChange({
                        bgColor: preset.bg,
                        bgGradient: null,
                        textColor: preset.text,
                      })
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white font-semibold"
                        : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-stone-600 dark:text-zinc-400 hover:border-rose-500"
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-black/10"
                      style={{ backgroundColor: preset.bg }}
                    />
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-semibold text-text-secondary">
                Background color
              </p>
              <ColorPill
                hex={bgColor}
                label="Announcement background color"
                onChange={(c) => onChange({ bgColor: c, bgGradient: null })}
              />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold text-text-secondary">
                Text color
              </p>
              <ColorPill
                hex={textColor}
                label="Announcement text color"
                onChange={(c) => onChange({ textColor: c })}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-text-secondary">
              Gradient combinations
            </p>
            <div className="flex flex-wrap gap-1.5">
              {GRADIENT_COLOR_PRESETS.map((preset) => {
                const active = bgGradient === preset.gradient;
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() =>
                      onChange({
                        bgGradient: preset.gradient,
                        bgColor: preset.fallbackBg,
                        textColor: preset.text,
                      })
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white font-semibold"
                        : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-stone-600 dark:text-zinc-400 hover:border-rose-500"
                    }`}
                  >
                    <span
                      className="h-3 w-5 rounded-full border border-black/10"
                      style={{ background: preset.gradient }}
                    />
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <p className="mb-1.5 text-xs font-semibold text-text-secondary">
                Gradient start
              </p>
              <ColorPill
                hex={customGradStart}
                label="Gradient start color"
                onChange={(c) => {
                  setCustomGradStart(c);
                  onChange({
                    bgColor: c,
                    bgGradient: `linear-gradient(90deg, ${c} 0%, ${customGradEnd} 100%)`,
                  });
                }}
              />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold text-text-secondary">
                Gradient end
              </p>
              <ColorPill
                hex={customGradEnd}
                label="Gradient end color"
                onChange={(c) => {
                  setCustomGradEnd(c);
                  onChange({
                    bgGradient: `linear-gradient(90deg, ${customGradStart} 0%, ${c} 100%)`,
                  });
                }}
              />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold text-text-secondary">
                Text color
              </p>
              <ColorPill
                hex={textColor}
                label="Announcement text color"
                onChange={(c) => onChange({ textColor: c })}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
