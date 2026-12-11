// â”€â”€â”€ Wallpaper sub-panel â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

import { useState } from "react";
import Link from "next/link";
import { Upload } from "lucide-react";
import { ColorPill } from "@/features/editor/components/EditorIcons";
import { WallpaperMediaModal } from "@/features/editor/components/WallpaperMediaModal";
import { buildWallpaperBackground } from "@/features/editor/data/previewPalettes";
import {
  DEFAULT_WALLPAPER_OPTIONS,
  DEFAULT_WALLPAPER_TRANSFORM,
} from "@/features/editor/data/themeConstants";
import type {
  DesignState,
  DesignSetters,
  UserPlan,
  WallpaperStyle,
} from "@/features/editor/types";
import {
  AMBIENT_WALLPAPER_PRESETS,
  EDITORIAL_WALLPAPER_PLATES,
  GRADIENT_WALLPAPER_PRESETS,
  PATTERN_OPTIONS,
  WALLPAPER_SWATCHES,
  getContrastRatio,
  pickAccessibleTextColor,
} from "@/features/editor/data/themeUtils";

interface Props {
  state: DesignState;
  setters: DesignSetters;
  userPlan?: UserPlan;
}

const WALLPAPER_STYLES: {
  id: WallpaperStyle;
  label: string;
  isPro?: boolean;
}[] = [
  { id: "fill", label: "Solid Matte" },
  { id: "gradient", label: "Silk Wash" },
  { id: "blur", label: "Ambient Blur" },
  { id: "pattern", label: "Pattern" },
  { id: "image", label: "Editorial Art", isPro: true },
  { id: "video", label: "Video Loop", isPro: true },
];

const GRADIENT_ANGLES = [
  { angle: 145, label: "Diagonal" },
  { angle: 180, label: "Top â†’ Bottom" },
  { angle: 90, label: "Left â†’ Right" },
  { angle: 45, label: "Upward" },
];

export function WallpaperPanel({ state, setters, userPlan = "free" }: Props) {
  const [mediaModalType, setMediaModalType] = useState<
    "image" | "video" | null
  >(null);

  const transform = state.wallpaperTransform ?? DEFAULT_WALLPAPER_TRANSFORM;
  const options = {
    ...DEFAULT_WALLPAPER_OPTIONS,
    ...(state.wallpaperOptions ?? {}),
  };

  function ensureReadableTextForBg(bgHex: string) {
    const ratio = getContrastRatio(state.pageTextColor, bgHex);
    if (ratio !== null && ratio < 4.5) {
      const accessible = pickAccessibleTextColor(bgHex);
      setters.setPageTextColor(accessible);
      setters.setTitleColor(accessible);
    }
  }

  function handleBackgroundSelect(hex: string) {
    setters.setBgColor(hex);
    ensureReadableTextForBg(hex);
  }

  function ensureReadableMediaText() {
    const ratio = getContrastRatio(state.pageTextColor, "#18181B");
    if (ratio !== null && ratio < 4.5) {
      setters.setPageTextColor("#FFFFFF");
      setters.setTitleColor("#FFFFFF");
    }
  }

  function handleSelectWallpaperStyle(id: WallpaperStyle) {
    setters.setWallpaperStyle(id);
    if (id === "image" || id === "video") {
      ensureReadableMediaText();
      setMediaModalType(id);
    }
  }

  const isPreviewingProMedia =
    userPlan !== "pro" &&
    (state.wallpaperStyle === "image" || state.wallpaperStyle === "video");

  return (
    <div className="space-y-5">
      {/* Surface Material (exact crowdup-studio 3-col grid) */}
      <div>
        <p className="text-xs font-semibold text-stone-800 dark:text-zinc-200 mb-2">
          Surface material
        </p>
        <div className="grid grid-cols-3 gap-2">
          {WALLPAPER_STYLES.map((s) => {
            const active = state.wallpaperStyle === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectWallpaperStyle(s.id)}
                className={`relative py-2.5 px-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
                    : "border-stone-200 dark:border-zinc-800 text-stone-600 dark:text-zinc-400 hover:border-stone-400"
                }`}
              >
                <span>{s.label}</span>
                {s.isPro && (
                  <span className="ml-1 inline-block rounded-full bg-rose-600 px-1.5 py-[1px] text-[8px] font-bold uppercase tracking-wider text-white align-middle">
                    Pro
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gradient Presets & Color Controls */}
      {state.wallpaperStyle === "gradient" && (
        <div className="pt-4 border-t border-stone-200/80 dark:border-zinc-800 space-y-4">
          <div>
            <p className="text-xs font-semibold text-stone-800 dark:text-zinc-200 mb-2">
              Gradient presets
            </p>
            <div className="grid grid-cols-2 gap-2">
              {GRADIENT_WALLPAPER_PRESETS.map((preset) => {
                const active =
                  state.bgColor.toUpperCase() === preset.start.toUpperCase() &&
                  options.gradientEndColor.toUpperCase() ===
                    preset.end.toUpperCase();
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      setters.setBgColor(preset.start);
                      setters.setWallpaperOptions?.({
                        gradientEndColor: preset.end,
                        gradientAngle: preset.angle,
                      });
                      ensureReadableTextForBg(preset.start);
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
                        : "border-stone-200 dark:border-zinc-800 hover:border-rose-500 text-stone-700 dark:text-zinc-300"
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full shrink-0 border border-black/10"
                      style={{
                        background: `linear-gradient(${preset.angle}deg, ${preset.start}, ${preset.end})`,
                      }}
                    />
                    <span className="truncate">{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-stone-200/70 dark:divide-zinc-800">
            <div className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-stone-800 dark:text-zinc-200">
                  Top tone
                </p>
                <p className="text-[11px] text-stone-500 dark:text-zinc-400">
                  Starting wash color
                </p>
              </div>
              <ColorPill
                hex={state.bgColor}
                label="Gradient start color"
                onChange={handleBackgroundSelect}
              />
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-stone-800 dark:text-zinc-200">
                  Bottom tone
                </p>
                <p className="text-[11px] text-stone-500 dark:text-zinc-400">
                  Ending wash color
                </p>
              </div>
              <ColorPill
                hex={options.gradientEndColor}
                label="Gradient end color"
                onChange={(c) =>
                  setters.setWallpaperOptions?.({ gradientEndColor: c })
                }
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-stone-800 dark:text-zinc-200 mb-2">
              Direction
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {GRADIENT_ANGLES.map((a) => {
                const active = options.gradientAngle === a.angle;
                return (
                  <button
                    key={a.angle}
                    type="button"
                    onClick={() =>
                      setters.setWallpaperOptions?.({ gradientAngle: a.angle })
                    }
                    className={`rounded-xl border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900"
                        : "border-stone-200 dark:border-zinc-800 text-stone-600 dark:text-zinc-400 hover:border-stone-400"
                    }`}
                  >
                    {a.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Ambient Blur Presets & Dual Orb Colors */}
      {state.wallpaperStyle === "blur" && (
        <div className="space-y-3 pt-4 border-t border-stone-200/80 dark:border-zinc-800">
          <p className="text-xs font-semibold text-stone-800 dark:text-zinc-200">
            Ambient orb atmospheres
          </p>
          <div className="grid grid-cols-2 gap-2">
            {AMBIENT_WALLPAPER_PRESETS.map((preset) => {
              const active =
                state.bgColor.toUpperCase() === preset.base.toUpperCase() &&
                options.ambientColor1.toUpperCase() ===
                  preset.orb1.toUpperCase() &&
                options.ambientColor2.toUpperCase() ===
                  preset.orb2.toUpperCase();
              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    setters.setBgColor(preset.base);
                    setters.setWallpaperOptions?.({
                      ambientColor1: preset.orb1,
                      ambientColor2: preset.orb2,
                    });
                    ensureReadableTextForBg(preset.base);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
                      : "border-stone-200 dark:border-zinc-800 hover:border-rose-500 text-stone-700 dark:text-zinc-300"
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${preset.orb1}, ${preset.orb2})`,
                    }}
                  />
                  <span className="truncate">{preset.name}</span>
                </button>
              );
            })}
          </div>
          <div className="divide-y divide-stone-200/70 dark:divide-zinc-800">
            <div className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-stone-800 dark:text-zinc-200">
                  Glow orb 1
                </p>
                <p className="text-[11px] text-stone-500 dark:text-zinc-400">
                  Top-left atmospheric wash
                </p>
              </div>
              <ColorPill
                hex={options.ambientColor1}
                label="Ambient orb 1 color"
                onChange={(c) =>
                  setters.setWallpaperOptions?.({ ambientColor1: c })
                }
              />
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-stone-800 dark:text-zinc-200">
                  Glow orb 2
                </p>
                <p className="text-[11px] text-stone-500 dark:text-zinc-400">
                  Bottom-right atmospheric wash
                </p>
              </div>
              <ColorPill
                hex={options.ambientColor2}
                label="Ambient orb 2 color"
                onChange={(c) =>
                  setters.setWallpaperOptions?.({ ambientColor2: c })
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* Pattern Picker + Opacity, Color & Spacing */}
      {state.wallpaperStyle === "pattern" && (
        <div className="rounded-xl border border-border-subtle bg-surface-panel/40 p-3.5 space-y-3.5">
          <div>
            <p className="text-xs font-semibold text-text-primary mb-2">
              Pattern style
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {PATTERN_OPTIONS.map((pat) => {
                const active = options.patternType === pat.id;
                const patThumb = buildWallpaperBackground(
                  "pattern",
                  state.bgColor,
                  state.bgColor,
                  state.btnColor,
                  {
                    ...options,
                    patternType: pat.id,
                    patternOpacity: Math.max(20, options.patternOpacity),
                    patternSize: 12,
                  },
                );
                return (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() =>
                      setters.setWallpaperOptions?.({ patternType: pat.id })
                    }
                    className={`rounded-xl border p-1.5 text-center transition-colors cursor-pointer ${
                      active
                        ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30"
                        : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-stone-400"
                    }`}
                  >
                    <div
                      className="h-9 rounded-lg border border-black/10 mb-1"
                      style={patThumb}
                    />
                    <span className="text-[10.5px] font-medium text-text-primary">
                      {pat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-subtle">
            <span className="text-xs font-semibold text-text-primary">
              Pattern color
            </span>
            <ColorPill
              hex={options.patternColor}
              label="Pattern color"
              onChange={(c) =>
                setters.setWallpaperOptions?.({ patternColor: c })
              }
            />
          </div>

          <div className="space-y-1.5 pt-2 border-t border-border-subtle">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="wp-pattern-opacity"
                className="font-semibold text-text-primary"
              >
                Pattern opacity ({options.patternOpacity}%)
              </label>
              <span className="text-[11px] text-text-muted">
                Subtle to bold
              </span>
            </div>
            <input
              id="wp-pattern-opacity"
              type="range"
              min={5}
              max={60}
              step={1}
              value={options.patternOpacity}
              onChange={(e) =>
                setters.setWallpaperOptions?.({
                  patternOpacity: parseInt(e.target.value, 10),
                })
              }
              className="w-full accent-ink cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="wp-pattern-size"
                className="font-semibold text-text-primary"
              >
                Pattern spacing ({options.patternSize}px)
              </label>
              <span className="text-[11px] text-text-muted">Density</span>
            </div>
            <input
              id="wp-pattern-size"
              type="range"
              min={10}
              max={36}
              step={2}
              value={options.patternSize}
              onChange={(e) =>
                setters.setWallpaperOptions?.({
                  patternSize: parseInt(e.target.value, 10),
                })
              }
              className="w-full accent-ink cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* Curated Editorial Plates for Image Wallpaper */}
      {state.wallpaperStyle === "image" && (
        <div className="space-y-3 pt-4 border-t border-stone-200/80 dark:border-zinc-800">
          <p className="text-xs font-semibold text-stone-800 dark:text-zinc-200">
            Curated editorial plates
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {EDITORIAL_WALLPAPER_PLATES.map((plate) => {
              const active = state.wallpaperImageUrl === plate.src;
              return (
                <button
                  key={plate.label}
                  type="button"
                  onClick={() => setters.setWallpaperImageUrl?.(plate.src)}
                  className={`group overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? "border-rose-600 ring-1 ring-rose-600/30"
                      : "border-stone-200 dark:border-zinc-800 hover:border-stone-400"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={plate.src}
                    alt={plate.label}
                    className="h-24 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <p className="px-2.5 py-1.5 text-[11px] font-medium text-stone-800 dark:text-zinc-200">
                    {plate.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Image/Video Crop Summary + Edit Modal Trigger */}
      {(state.wallpaperStyle === "image" ||
        state.wallpaperStyle === "video") && (
        <div className="space-y-2 pt-2">
          <button
            type="button"
            onClick={() =>
              setMediaModalType(
                state.wallpaperStyle === "video" ? "video" : "image",
              )
            }
            className="w-full py-2.5 rounded-xl border border-dashed border-stone-300 dark:border-zinc-700 text-xs font-medium text-stone-600 dark:text-zinc-300 hover:border-rose-500 hover:text-rose-600 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>
              Upload / crop custom{" "}
              {state.wallpaperStyle === "video" ? "video" : "backdrop"}
            </span>
          </button>
          <p className="text-[11px] text-center text-stone-500 dark:text-zinc-400 font-mono-tabular">
            Zoom {Math.round(transform.zoom * 100)}% Â· Dim{" "}
            {transform.overlayOpacity}%
          </p>
        </div>
      )}

      {/* Pro Preview Notice */}
      {isPreviewingProMedia && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/25 bg-rose-50/50 dark:bg-rose-950/20 px-3.5 py-2.5 text-xs">
          <span className="text-stone-800 dark:text-zinc-200 font-medium">
            Previewing Pro {state.wallpaperStyle} wallpaper â€” test before
            upgrading.
          </span>
          <Link
            href="/dashboard/settings/payments"
            className="font-semibold text-rose-600 underline underline-offset-2"
          >
            Upgrade to publish
          </Link>
        </div>
      )}

      {/* Base Background color + our Preset Swatches */}
      <div className="pt-4 border-t border-stone-200/80 dark:border-zinc-800 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-stone-800 dark:text-zinc-200">
              Base canvas color
            </p>
            <p className="text-[11px] text-stone-500 dark:text-zinc-400">
              Foundation tone behind surfaces
            </p>
          </div>
          <ColorPill
            hex={state.bgColor}
            label="Background color"
            onChange={handleBackgroundSelect}
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {WALLPAPER_SWATCHES.map((sw) => {
            const active = state.bgColor.toUpperCase() === sw.hex.toUpperCase();
            return (
              <button
                key={sw.hex}
                type="button"
                title={sw.name}
                aria-label={`Set background color to ${sw.name}`}
                onClick={() => handleBackgroundSelect(sw.hex)}
                className={`h-6 w-6 rounded-full border transition-transform cursor-pointer ${
                  active
                    ? "scale-110 ring-2 ring-rose-600 ring-offset-1 border-white"
                    : "border-black/15 hover:scale-105"
                }`}
                style={{ backgroundColor: sw.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Media Crop & Upload Modal */}
      {mediaModalType && (
        <WallpaperMediaModal
          mediaType={mediaModalType}
          mediaUrl={
            mediaModalType === "image"
              ? (state.wallpaperImageUrl ?? null)
              : (state.wallpaperVideoUrl ?? null)
          }
          transform={transform}
          accentColor={state.bgColor}
          onClose={() => setMediaModalType(null)}
          onSave={(nextUrl, nextTransform) => {
            if (mediaModalType === "image") {
              setters.setWallpaperImageUrl?.(nextUrl);
            } else {
              setters.setWallpaperVideoUrl?.(nextUrl);
            }
            setters.setWallpaperTransform?.(nextTransform);
            setters.setWallpaperStyle(mediaModalType);
            ensureReadableMediaText();
          }}
        />
      )}
    </div>
  );
}
