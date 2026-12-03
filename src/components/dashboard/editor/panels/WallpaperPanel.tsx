// ─── Wallpaper sub-panel ──────────────────────────────────────────────────────

import { useState } from 'react';
import Link from 'next/link';
import { ColorPill } from '../ui/EditorIcons';
import { WallpaperMediaModal } from '../ui/WallpaperMediaModal';
import { buildWallpaperBackground } from '../preview/previewPalettes';
import {
  DEFAULT_WALLPAPER_OPTIONS,
  DEFAULT_WALLPAPER_TRANSFORM,
  type DesignState,
  type DesignSetters,
  type UserPlan,
  type WallpaperStyle,
} from '../types';
import {
  AMBIENT_WALLPAPER_PRESETS,
  GRADIENT_WALLPAPER_PRESETS,
  PATTERN_OPTIONS,
  WALLPAPER_SWATCHES,
  getContrastRatio,
  pickAccessibleTextColor,
} from './themeUtils';

interface Props {
  state: DesignState;
  setters: DesignSetters;
  userPlan?: UserPlan;
}

const WALLPAPER_STYLES: { id: WallpaperStyle; label: string; desc: string; isPro?: boolean }[] = [
  { id: 'fill', label: 'Solid Fill', desc: 'Clean matte surface' },
  { id: 'gradient', label: 'Gradient', desc: 'Custom two-tone wash' },
  { id: 'blur', label: 'Ambient Blur', desc: 'Dual glowing orbs' },
  { id: 'pattern', label: 'Pattern', desc: '6 geometric textures' },
  { id: 'image', label: 'Image', desc: 'Photo or artwork', isPro: true },
  { id: 'video', label: 'Video', desc: 'Looping motion', isPro: true },
];

const GRADIENT_ANGLES = [
  { angle: 145, label: 'Diagonal' },
  { angle: 180, label: 'Top → Bottom' },
  { angle: 90, label: 'Left → Right' },
  { angle: 45, label: 'Upward' },
];

export function WallpaperPanel({ state, setters, userPlan = 'free' }: Props) {
  const [mediaModalType, setMediaModalType] = useState<'image' | 'video' | null>(null);

  const transform = state.wallpaperTransform ?? DEFAULT_WALLPAPER_TRANSFORM;
  const options = { ...DEFAULT_WALLPAPER_OPTIONS, ...(state.wallpaperOptions ?? {}) };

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
    const ratio = getContrastRatio(state.pageTextColor, '#18181B');
    if (ratio !== null && ratio < 4.5) {
      setters.setPageTextColor('#FFFFFF');
      setters.setTitleColor('#FFFFFF');
    }
  }

  function handleSelectWallpaperStyle(id: WallpaperStyle) {
    setters.setWallpaperStyle(id);
    if (id === 'image' || id === 'video') {
      ensureReadableMediaText();
      setMediaModalType(id);
    }
  }

  const isPreviewingProMedia =
    userPlan !== 'pro' && (state.wallpaperStyle === 'image' || state.wallpaperStyle === 'video');

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-text-primary">Wallpaper</h3>
        <p className="text-xs text-text-muted mt-0.5">
          Choose how your page background renders across mobile and desktop.
        </p>
      </div>

      {/* Style cards */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-text-secondary">Surface style</p>
          <span className="text-[11px] text-text-muted capitalize">{state.wallpaperStyle}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {WALLPAPER_STYLES.map((s) => {
            const active = state.wallpaperStyle === s.id;
            const thumbStyle: React.CSSProperties =
              s.id === 'image' && state.wallpaperImageUrl
                ? {
                    backgroundImage: `url(${state.wallpaperImageUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }
                : buildWallpaperBackground(s.id, state.bgColor, state.bgColor, state.btnColor, options);

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectWallpaperStyle(s.id)}
                className={`rounded-xl border p-2 text-left transition-all ${
                  active
                    ? 'border-ink ring-1 ring-ink bg-surface-panel/40'
                    : 'border-border-subtle bg-surface-card hover:border-border-default'
                }`}
              >
                <div
                  className="h-12 rounded-lg border border-black/10 mb-2 relative overflow-hidden flex items-center justify-center"
                  style={thumbStyle}
                >
                  {s.id === 'video' && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/55 text-white">
                      <svg className="w-2.5 h-2.5 translate-x-[0.5px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  )}
                  {s.id === 'image' && !state.wallpaperImageUrl && (
                    <svg className="w-4 h-4 text-white/85" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="m21 15-5-5L5 21" />
                    </svg>
                  )}
                  {s.isPro && (
                    <span className="absolute top-1 right-1 rounded-full bg-wine px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-blush">
                      Pro
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-text-primary leading-tight">{s.label}</p>
                <p className="text-[10.5px] text-text-muted mt-0.5">{s.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Gradient Presets & Color Controls */}
      {state.wallpaperStyle === 'gradient' && (
        <div className="rounded-xl border border-border-subtle bg-surface-panel/40 p-3.5 space-y-3.5">
          <div>
            <p className="text-xs font-semibold text-text-primary mb-2">Gradient presets</p>
            <div className="flex flex-wrap gap-1.5">
              {GRADIENT_WALLPAPER_PRESETS.map((preset) => {
                const active =
                  state.bgColor.toUpperCase() === preset.start.toUpperCase() &&
                  options.gradientEndColor.toUpperCase() === preset.end.toUpperCase();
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
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      active
                        ? 'border-ink bg-surface-subtle text-text-primary font-semibold'
                        : 'border-border-subtle bg-surface-card text-text-secondary hover:border-border-default'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/15"
                      style={{
                        background: `linear-gradient(${preset.angle}deg, ${preset.start}, ${preset.end})`,
                      }}
                    />
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-border-subtle">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-text-primary">Start color</span>
              <ColorPill hex={state.bgColor} label="Gradient start color" onChange={handleBackgroundSelect} />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-text-primary">End color</span>
              <ColorPill
                hex={options.gradientEndColor}
                label="Gradient end color"
                onChange={(c) => setters.setWallpaperOptions?.({ gradientEndColor: c })}
              />
            </div>
          </div>

          <div className="pt-2 border-t border-border-subtle">
            <p className="text-xs font-semibold text-text-secondary mb-2">Direction</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {GRADIENT_ANGLES.map((a) => {
                const active = options.gradientAngle === a.angle;
                return (
                  <button
                    key={a.angle}
                    type="button"
                    onClick={() => setters.setWallpaperOptions?.({ gradientAngle: a.angle })}
                    className={`rounded-lg border px-2 py-1.5 text-[10.5px] font-medium transition-colors ${
                      active
                        ? 'border-ink bg-ink text-white'
                        : 'border-border-subtle bg-surface-card text-text-secondary hover:border-border-default'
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
      {state.wallpaperStyle === 'blur' && (
        <div className="rounded-xl border border-border-subtle bg-surface-panel/40 p-3.5 space-y-3.5">
          <div>
            <p className="text-xs font-semibold text-text-primary mb-2">Ambient presets</p>
            <div className="flex flex-wrap gap-1.5">
              {AMBIENT_WALLPAPER_PRESETS.map((preset) => {
                const active =
                  state.bgColor.toUpperCase() === preset.base.toUpperCase() &&
                  options.ambientColor1.toUpperCase() === preset.orb1.toUpperCase() &&
                  options.ambientColor2.toUpperCase() === preset.orb2.toUpperCase();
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
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      active
                        ? 'border-ink bg-surface-subtle text-text-primary font-semibold'
                        : 'border-border-subtle bg-surface-card text-text-secondary hover:border-border-default'
                    }`}
                  >
                    <span className="flex -space-x-1">
                      <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: preset.base }} />
                      <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: preset.orb1 }} />
                      <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: preset.orb2 }} />
                    </span>
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-border-subtle">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-text-primary">Glow orb 1 (top-left)</span>
              <ColorPill
                hex={options.ambientColor1}
                label="Ambient orb 1 color"
                onChange={(c) => setters.setWallpaperOptions?.({ ambientColor1: c })}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-subtle">
              <span className="text-xs font-semibold text-text-primary">Glow orb 2 (bottom-right)</span>
              <ColorPill
                hex={options.ambientColor2}
                label="Ambient orb 2 color"
                onChange={(c) => setters.setWallpaperOptions?.({ ambientColor2: c })}
              />
            </div>
          </div>
        </div>
      )}

      {/* Pattern Picker + Opacity, Color & Spacing */}
      {state.wallpaperStyle === 'pattern' && (
        <div className="rounded-xl border border-border-subtle bg-surface-panel/40 p-3.5 space-y-3.5">
          <div>
            <p className="text-xs font-semibold text-text-primary mb-2">Pattern style</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {PATTERN_OPTIONS.map((pat) => {
                const active = options.patternType === pat.id;
                const patThumb = buildWallpaperBackground(
                  'pattern',
                  state.bgColor,
                  state.bgColor,
                  state.btnColor,
                  { ...options, patternType: pat.id, patternOpacity: Math.max(20, options.patternOpacity), patternSize: 12 },
                );
                return (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() => setters.setWallpaperOptions?.({ patternType: pat.id })}
                    className={`rounded-xl border p-1.5 text-center transition-colors ${
                      active
                        ? 'border-ink ring-1 ring-ink bg-surface-card'
                        : 'border-border-subtle bg-surface-card hover:border-border-default'
                    }`}
                  >
                    <div
                      className="h-9 rounded-lg border border-black/10 mb-1"
                      style={patThumb}
                    />
                    <span className="text-[10.5px] font-medium text-text-primary">{pat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-subtle">
            <span className="text-xs font-semibold text-text-primary">Pattern color</span>
            <ColorPill
              hex={options.patternColor}
              label="Pattern color"
              onChange={(c) => setters.setWallpaperOptions?.({ patternColor: c })}
            />
          </div>

          <div className="space-y-1.5 pt-2 border-t border-border-subtle">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="wp-pattern-opacity" className="font-semibold text-text-primary">
                Pattern opacity ({options.patternOpacity}%)
              </label>
              <span className="text-[11px] text-text-muted">Subtle to bold</span>
            </div>
            <input
              id="wp-pattern-opacity"
              type="range"
              min={5}
              max={60}
              step={1}
              value={options.patternOpacity}
              onChange={(e) =>
                setters.setWallpaperOptions?.({ patternOpacity: parseInt(e.target.value, 10) })
              }
              className="w-full accent-ink cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="wp-pattern-size" className="font-semibold text-text-primary">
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
                setters.setWallpaperOptions?.({ patternSize: parseInt(e.target.value, 10) })
              }
              className="w-full accent-ink cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* Active Image/Video Crop Summary + Edit Modal Trigger */}
      {(state.wallpaperStyle === 'image' || state.wallpaperStyle === 'video') && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-border-subtle bg-surface-panel/40 p-3.5">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-text-primary capitalize">
              {state.wallpaperStyle} crop &amp; fit
            </p>
            <p className="text-[11px] text-text-muted mt-0.5">
              Zoom <span className="font-mono font-medium text-text-secondary">{Math.round(transform.zoom * 100)}%</span> · Dim{' '}
              <span className="font-mono font-medium text-text-secondary">{transform.overlayOpacity}%</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMediaModalType(state.wallpaperStyle === 'video' ? 'video' : 'image')}
            className="h-8 rounded-lg bg-ink px-3 text-[11px] font-semibold text-white hover:bg-ink-soft shrink-0"
          >
            Edit media &amp; crop
          </button>
        </div>
      )}

      {/* Pro Preview Notice */}
      {isPreviewingProMedia && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-wine/20 bg-blush/50 px-3.5 py-2.5 text-xs">
          <span className="text-text-primary font-medium">
            Previewing Pro {state.wallpaperStyle} wallpaper — test with your own media before upgrading.
          </span>
          <Link
            href="/dashboard/settings/payments"
            className="font-semibold text-wine underline underline-offset-2 hover:text-brand"
          >
            Upgrade to publish
          </Link>
        </div>
      )}

      {/* Base Background color + quick swatches */}
      <div className="rounded-xl border border-border-subtle bg-surface-panel/40 p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-text-primary">Base background color</p>
            <p className="text-[11px] text-text-muted">Canvas tone used behind patterns, blur, or fill</p>
          </div>
          <ColorPill hex={state.bgColor} label="Background color" onChange={handleBackgroundSelect} />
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
                className={`h-6 w-6 rounded-full border transition-transform ${
                  active
                    ? 'scale-110 ring-2 ring-ink ring-offset-1 border-white'
                    : 'border-black/15 hover:scale-105'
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
            mediaModalType === 'image'
              ? (state.wallpaperImageUrl ?? null)
              : (state.wallpaperVideoUrl ?? null)
          }
          transform={transform}
          accentColor={state.bgColor}
          onClose={() => setMediaModalType(null)}
          onSave={(nextUrl, nextTransform) => {
            if (mediaModalType === 'image') {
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
