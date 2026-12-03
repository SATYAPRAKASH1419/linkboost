'use client';

import { useState } from 'react';
import { ColorPill } from '../../ui/EditorIcons';
import type { AnnouncementSettings } from '../../types';
import { GRADIENT_COLOR_PRESETS, SOLID_COLOR_PRESETS } from './announcementConstants';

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
  const [customGradStart, setCustomGradStart] = useState('#5C0F1B');
  const [customGradEnd, setCustomGradEnd] = useState('#E23744');

  return (
    <div className="border-t border-border-subtle pt-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
            05 · Colors
          </p>
          <p className="text-sm font-semibold text-text-primary mt-0.5">
            Solid &amp; gradient palettes
          </p>
        </div>
        <div
          className="inline-flex items-center gap-1 rounded-xl bg-surface-panel p-1 border border-border-subtle"
          role="radiogroup"
          aria-label="Background fill mode"
        >
          <button
            type="button"
            role="radio"
            aria-checked={!bgGradient}
            onClick={() => onChange({ bgGradient: null })}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              !bgGradient
                ? 'bg-surface-card text-text-primary shadow-xs'
                : 'text-text-muted hover:text-text-primary'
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
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              bgGradient
                ? 'bg-surface-card text-text-primary shadow-xs'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Gradient
          </button>
        </div>
      </div>

      {!bgGradient ? (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-text-secondary">Solid combinations</p>
            <div className="flex flex-wrap gap-1.5">
              {SOLID_COLOR_PRESETS.map((preset) => {
                const active = bgColor.toLowerCase() === preset.bg.toLowerCase();
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() =>
                      onChange({ bgColor: preset.bg, bgGradient: null, textColor: preset.text })
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      active
                        ? 'border-ink bg-surface-panel text-text-primary ring-1 ring-ink'
                        : 'border-border-subtle bg-surface-card text-text-secondary hover:border-border-default hover:text-text-primary'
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
              <p className="mb-1.5 text-xs font-semibold text-text-secondary">Background color</p>
              <ColorPill
                hex={bgColor}
                label="Announcement background color"
                onChange={(c) => onChange({ bgColor: c, bgGradient: null })}
              />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold text-text-secondary">Text color</p>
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
            <p className="text-xs font-medium text-text-secondary">Gradient combinations</p>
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
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      active
                        ? 'border-ink bg-surface-panel text-text-primary ring-1 ring-ink'
                        : 'border-border-subtle bg-surface-card text-text-secondary hover:border-border-default hover:text-text-primary'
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
              <p className="mb-1.5 text-xs font-semibold text-text-secondary">Gradient start</p>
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
              <p className="mb-1.5 text-xs font-semibold text-text-secondary">Gradient end</p>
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
              <p className="mb-1.5 text-xs font-semibold text-text-secondary">Text color</p>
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
