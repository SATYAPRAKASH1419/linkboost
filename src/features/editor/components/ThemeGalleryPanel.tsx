// â”€â”€â”€ Theme gallery panel â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

import { useState } from "react";
import type { DesignState, DesignSetters } from "@/features/editor/types";
import {
  CURATED_THEME_PRESETS,
  type CuratedThemePreset,
} from "@/features/editor/data/themeUtils";

interface Props {
  state: DesignState;
  setters: DesignSetters;
}

type MoodFilter = "all" | "light" | "dark" | "bold";

export function ThemeGalleryPanel({ state, setters }: Props) {
  const [mood, setMood] = useState<MoodFilter>("all");

  function applyPreset(t: CuratedThemePreset) {
    setters.setSelectedTheme(t.themeId);
    setters.setBgColor(t.bg);
    setters.setBtnColor(t.btn);
    setters.setBtnTextColor(t.btnText);
    setters.setPageTextColor(t.text);
    setters.setTitleColor(t.titleColor);
    setters.setBtnShadowColor?.(t.btnShadowColor);
    setters.setWallpaperStyle(t.wallpaperStyle);
    if (t.wallpaperImageUrl) {
      setters.setWallpaperImageUrl?.(t.wallpaperImageUrl);
    }
    if (
      t.gradientEndColor ||
      t.ambientColor1 ||
      t.ambientColor2 ||
      t.patternType
    ) {
      setters.setWallpaperOptions?.({
        ...(t.gradientEndColor ? { gradientEndColor: t.gradientEndColor } : {}),
        ...(t.ambientColor1 ? { ambientColor1: t.ambientColor1 } : {}),
        ...(t.ambientColor2 ? { ambientColor2: t.ambientColor2 } : {}),
        ...(t.patternType ? { patternType: t.patternType } : {}),
      });
    }
    setters.setButtonStyle(t.buttonStyle);
    setters.setCornerIdx(t.cornerIdx);
    setters.setBtnShadow(t.btnShadow);
    setters.setPageFont(t.pageFont);
    setters.setAltTitleFont(t.altTitleFont);
  }

  function isPresetActive(t: CuratedThemePreset): boolean {
    return (
      state.selectedTheme === t.themeId &&
      state.bgColor.toUpperCase() === t.bg.toUpperCase() &&
      state.btnColor.toUpperCase() === t.btn.toUpperCase()
    );
  }

  function handleSurpriseMe() {
    const currentIdx = CURATED_THEME_PRESETS.findIndex((t) =>
      isPresetActive(t),
    );
    const pool = CURATED_THEME_PRESETS.filter((_, idx) => idx !== currentIdx);
    const next =
      pool[Math.floor(Math.random() * pool.length)] ?? CURATED_THEME_PRESETS[0];
    applyPreset(next);
  }

  const visiblePresets =
    mood === "all"
      ? CURATED_THEME_PRESETS
      : CURATED_THEME_PRESETS.filter((t) => t.mood === mood);

  return (
    <div className="space-y-5">
      {/* Header row + Surprise Me */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">
            Quick-Start Themes
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            One click sets your colors, wallpaper, buttons, and typography
            together.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSurpriseMe}
          className="inline-flex h-8 items-center gap-1.5 rounded-xl bg-[#161514] dark:bg-white px-3 text-xs font-semibold text-white dark:text-[#161514] hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
        >
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
          </svg>
          <span>Surprise me</span>
        </button>
      </div>

      {/* Mood filter pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { id: "all", label: "All looks" },
            { id: "light", label: "Light & Airy" },
            { id: "dark", label: "Dark Mode" },
            { id: "bold", label: "Bold Color" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMood(tab.id)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
              mood === tab.id
                ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
                : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Theme cards */}
      <div className="grid grid-cols-2 gap-3">
        {visiblePresets.map((t) => {
          const active = isPresetActive(t);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => applyPreset(t)}
              className={`group rounded-2xl border p-2 text-left transition-all cursor-pointer ${
                active
                  ? "border-rose-600 ring-1 ring-rose-600/30 bg-rose-50/40 dark:bg-rose-950/20 shadow-xs"
                  : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-stone-400 hover:-translate-y-0.5"
              }`}
            >
              {/* Miniature phone wireframe */}
              <div
                className="h-28 rounded-xl border border-black/10 relative overflow-hidden p-2.5 flex flex-col justify-between"
                style={{
                  background:
                    t.wallpaperStyle === "gradient"
                      ? `linear-gradient(155deg, ${t.bg} 0%, ${t.accent}2e 100%)`
                      : t.wallpaperStyle === "blur"
                        ? `radial-gradient(circle at 25% 20%, ${t.accent}30, ${t.bg} 70%)`
                        : t.bg,
                  backgroundImage:
                    t.wallpaperStyle === "pattern"
                      ? `radial-gradient(${t.accent}26 1px, transparent 1px)`
                      : undefined,
                  backgroundSize:
                    t.wallpaperStyle === "pattern" ? "8px 8px" : undefined,
                }}
              >
                <div className="flex flex-col items-center gap-1 pt-0.5">
                  <span
                    className="h-5 w-5 rounded-full border border-black/10 flex items-center justify-center text-[8px] font-bold"
                    style={{
                      backgroundColor: t.text,
                      color: t.bg,
                      fontFamily: t.altTitleFont
                        ? "'Playfair Display', Georgia, serif"
                        : undefined,
                    }}
                  >
                    A
                  </span>
                  <span
                    className="h-1.5 w-10 rounded-full opacity-80"
                    style={{ backgroundColor: t.text }}
                  />
                </div>

                <div className="space-y-1.5">
                  <span
                    className="block h-3 w-full border border-black/5"
                    style={{
                      backgroundColor: t.accent,
                      borderRadius:
                        t.cornerIdx === 3
                          ? "999px"
                          : t.cornerIdx === 1
                            ? "4px"
                            : "6px",
                    }}
                  />
                  <span
                    className="block h-3 w-full border border-black/5"
                    style={{
                      backgroundColor: t.btn,
                      borderRadius:
                        t.cornerIdx === 3
                          ? "999px"
                          : t.cornerIdx === 1
                            ? "4px"
                            : "6px",
                      boxShadow:
                        t.btnShadow === "hard"
                          ? `2px 2px 0px ${t.text}`
                          : t.btnShadow === "strong"
                            ? "0 4px 10px rgba(0,0,0,0.18)"
                            : t.btnShadow === "soft"
                              ? "0 2px 6px rgba(0,0,0,0.1)"
                              : undefined,
                    }}
                  />
                </div>

                {active && (
                  <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-white shadow-xs">
                    <svg
                      className="w-2.5 h-2.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                )}
              </div>

              <div className="mt-2 px-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-text-primary">
                    {t.name}
                  </span>
                  <span className="flex items-center gap-0.5">
                    {[t.bg, t.btn, t.accent].map((c, idx) => (
                      <span
                        key={idx}
                        className="h-2 w-2 rounded-full border border-black/15"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </span>
                </div>
                <p className="text-[10.5px] text-text-muted truncate mt-0.5">
                  {t.tagline}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
