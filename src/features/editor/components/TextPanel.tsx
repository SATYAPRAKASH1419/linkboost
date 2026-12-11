// â”€â”€â”€ Text & Typography sub-panel â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

import { ColorPill } from "@/features/editor/components/EditorIcons";
import { getPageFontFamily } from "@/lib/pageFonts";
import { PAGE_FONTS } from "@/features/editor/data/themeConstants";
import type { DesignState, DesignSetters } from "@/features/editor/types";
import {
  FONT_METADATA,
  FONT_PAIRING_PRESETS,
  getContrastBadge,
  getContrastRatio,
  pickAccessibleTextColor,
} from "@/features/editor/data/themeUtils";

interface Props {
  state: DesignState;
  setters: DesignSetters;
}

export function TextPanel({ state, setters }: Props) {
  const pageContrast = getContrastBadge(
    getContrastRatio(state.pageTextColor, state.bgColor),
  );
  const titleContrast = getContrastBadge(
    getContrastRatio(state.titleColor, state.bgColor),
  );

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-text-primary">Typography</h3>
        <p className="text-xs text-text-muted mt-0.5">
          Pair fonts and fine-tune title and body text colors.
        </p>
      </div>

      {/* Live Typography Specimen */}
      <div
        className="rounded-xl border border-border-subtle p-4 text-center space-y-1 transition-colors"
        style={{
          backgroundColor: state.bgColor,
          fontFamily: getPageFontFamily(state.pageFont),
        }}
      >
        <p
          className="text-lg font-bold tracking-tight leading-tight"
          style={{
            color: state.titleColor,
            fontFamily: state.altTitleFont
              ? getPageFontFamily("Playfair Display")
              : getPageFontFamily(state.pageFont),
          }}
        >
          Your Creator Name
        </p>
        <p
          className="text-xs opacity-80 max-w-[260px] mx-auto leading-snug"
          style={{ color: state.pageTextColor }}
        >
          Sharing daily behind-the-scenes, gear picks &amp; creative resources.
        </p>
      </div>

      {/* Quick Font Pairings */}
      <div>
        <p className="text-xs font-semibold text-text-secondary mb-2.5">
          Quick pairings
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {FONT_PAIRING_PRESETS.map((pair) => {
            const active =
              state.pageFont === pair.pageFont &&
              state.altTitleFont === pair.altTitleFont;
            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => {
                  setters.setPageFont(pair.pageFont);
                  setters.setAltTitleFont(pair.altTitleFont);
                }}
                className={`rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
                    : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-stone-400"
                }`}
              >
                <p
                  className="text-xs font-bold text-text-primary"
                  style={{
                    fontFamily: pair.altTitleFont
                      ? getPageFontFamily("Playfair Display")
                      : getPageFontFamily(pair.pageFont),
                  }}
                >
                  {pair.label}
                </p>
                <p className="text-[10.5px] text-text-muted mt-0.5">
                  {pair.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Page Font Picker */}
      <div>
        <p className="text-xs font-semibold text-text-secondary mb-2.5">
          Page font
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PAGE_FONTS.map((font) => {
            const meta = FONT_METADATA[font] ?? {
              role: "Custom font",
              sample: "Preview text",
            };
            const active = state.pageFont === font;
            return (
              <button
                key={font}
                type="button"
                onClick={() => setters.setPageFont(font)}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
                    : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-stone-400"
                }`}
              >
                <div className="min-w-0">
                  <p
                    className="text-sm font-semibold text-text-primary truncate"
                    style={{ fontFamily: getPageFontFamily(font) }}
                  >
                    {font}
                  </p>
                  <p className="text-[10.5px] text-text-muted truncate">
                    {meta.role}
                  </p>
                </div>
                <span
                  className="text-base font-bold text-text-secondary shrink-0"
                  style={{ fontFamily: getPageFontFamily(font) }}
                >
                  Aa
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternative title font toggle */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-panel/40 px-3.5 py-3">
        <div>
          <p className="text-xs font-semibold text-text-primary">
            Editorial serif title
          </p>
          <p className="text-[11px] text-text-muted mt-0.5">
            Renders your display name in Playfair Display
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={state.altTitleFont}
          aria-label="Toggle editorial serif title font"
          onClick={() => setters.setAltTitleFont(!state.altTitleFont)}
          className={`w-11 h-6 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
            state.altTitleFont
              ? "bg-stone-900 dark:bg-rose-600"
              : "bg-stone-300 dark:bg-zinc-700"
          }`}
        >
          <span
            className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
              state.altTitleFont ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* Text colors + readability */}
      <div className="rounded-xl border border-border-subtle bg-surface-panel/40 p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-text-primary">
            Page text color
          </span>
          <ColorPill
            hex={state.pageTextColor}
            label="Page text color"
            onChange={setters.setPageTextColor}
          />
        </div>
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-border-subtle">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-text-primary">
              Title color
            </span>
            {state.titleColor.toUpperCase() !==
              state.pageTextColor.toUpperCase() && (
              <button
                type="button"
                onClick={() => setters.setTitleColor(state.pageTextColor)}
                className="text-[10.5px] font-medium text-text-muted hover:text-text-primary underline underline-offset-2"
              >
                Match page text
              </button>
            )}
          </div>
          <ColorPill
            hex={state.titleColor}
            label="Title color"
            onChange={setters.setTitleColor}
          />
        </div>

        <div className="flex items-center justify-between pt-1 text-[11px]">
          <span className="text-text-muted">
            Readability:{" "}
            <strong
              className={
                pageContrast.tone === "good" && titleContrast.tone === "good"
                  ? "text-emerald-700"
                  : pageContrast.tone === "poor" ||
                      titleContrast.tone === "poor"
                    ? "text-brand"
                    : "text-amber-700"
              }
            >
              {pageContrast.ratioText} ({pageContrast.label})
            </strong>
          </span>
          {(pageContrast.tone === "poor" || titleContrast.tone === "poor") && (
            <button
              type="button"
              onClick={() => {
                const fixed = pickAccessibleTextColor(state.bgColor);
                if (pageContrast.tone === "poor")
                  setters.setPageTextColor(fixed);
                if (titleContrast.tone === "poor") setters.setTitleColor(fixed);
              }}
              className="font-semibold text-brand hover:underline"
            >
              Auto-fix
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
