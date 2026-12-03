'use client';

import { useState, type RefObject } from 'react';
import Link from 'next/link';
import { ColorPill } from '../../ui/EditorIcons';
import type {
  AvatarBorder,
  AvatarShape,
  AvatarSize,
  FrameShape,
  HeaderLayout,
} from '../../types';
import {
  FRAME_SHAPES,
  PRO_LAYOUTS,
  STANDARD_LAYOUTS,
} from './headerBioConstants';
import { FrameShapeGlyph, HeaderWireframe } from './HeaderBioWireframes';

interface HeaderDesignSectionProps {
  sectionRef: RefObject<HTMLDivElement | null>;
  headerLayout: HeaderLayout;
  previewHeaderLayout: HeaderLayout | null;
  frameShape: FrameShape;
  headerBannerColor: string;
  avatarSize: AvatarSize;
  avatarShape: AvatarShape;
  avatarBorder: AvatarBorder;
  avatarBorderWidth: number;
  isProUser: boolean;
  onSelectLayout: (id: HeaderLayout) => void;
  onPreviewHeaderLayoutChange?: (layout: HeaderLayout | null) => void;
  onFrameShapeChange: (shape: FrameShape) => void;
  onHeaderBannerColorChange: (color: string) => void;
  onResetAvatarStyling: () => void;
  onAvatarSizeChange: (size: AvatarSize) => void;
  onAvatarShapeChange: (shape: AvatarShape) => void;
  onAvatarBorderChange: (border: AvatarBorder) => void;
  onAvatarBorderWidthChange: (width: number) => void;
}

export function HeaderDesignSection({
  sectionRef,
  headerLayout,
  previewHeaderLayout,
  frameShape,
  headerBannerColor,
  avatarSize,
  avatarShape,
  avatarBorder,
  avatarBorderWidth,
  isProUser,
  onSelectLayout,
  onPreviewHeaderLayoutChange,
  onFrameShapeChange,
  onHeaderBannerColorChange,
  onResetAvatarStyling,
  onAvatarSizeChange,
  onAvatarShapeChange,
  onAvatarBorderChange,
  onAvatarBorderWidthChange,
}: HeaderDesignSectionProps) {
  const activeHeaderLayout = previewHeaderLayout ?? headerLayout;
  const isProSelected = PRO_LAYOUTS.some((l) => l.id === activeHeaderLayout);
  const [styleTier, setStyleTier] = useState<'standard' | 'pro'>(
    isProSelected ? 'pro' : 'standard',
  );
  const [proExpanded, setProExpanded] = useState(
    () => PRO_LAYOUTS.findIndex((l) => l.id === activeHeaderLayout) >= 3,
  );

  const isPreviewingPro = Boolean(previewHeaderLayout && !isProUser);
  const previewProLabel =
    PRO_LAYOUTS.find((l) => l.id === previewHeaderLayout)?.label ?? null;
  const allLayouts = [...STANDARD_LAYOUTS, ...PRO_LAYOUTS];

  const visibleLayouts =
    styleTier === 'pro'
      ? proExpanded
        ? PRO_LAYOUTS
        : PRO_LAYOUTS.slice(0, 3)
      : STANDARD_LAYOUTS;

  const avatarShapeControlledByLayout =
    headerLayout === 'framed' ||
    headerLayout === 'spotlight' ||
    headerLayout === 'cinema' ||
    headerLayout === 'velvet_fade' ||
    headerLayout === 'gallery_frame';

  const avatarBorderLockedByLayout =
    headerLayout === 'spotlight' ||
    headerLayout === 'cinema' ||
    headerLayout === 'velvet_fade';

  return (
    <div ref={sectionRef} className="border-t border-border-subtle pt-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
            03 · Header Design
          </p>
          <p className="text-sm font-semibold text-text-primary mt-0.5">Header style &amp; avatar</p>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-xl bg-surface-panel p-1 border border-border-subtle"
          role="tablist"
          aria-label="Header style tier"
        >
          <button
            type="button"
            role="tab"
            aria-selected={styleTier === 'standard'}
            onClick={() => setStyleTier('standard')}
            className={`rounded-lg px-3 py-1 text-xs font-medium transition-all ${
              styleTier === 'standard'
                ? 'bg-surface-card text-text-primary shadow-xs'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Standard
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={styleTier === 'pro'}
            onClick={() => setStyleTier('pro')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-all ${
              styleTier === 'pro'
                ? 'bg-surface-card text-text-primary shadow-xs'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            <span>Signature Pro</span>
            <span className="rounded-full bg-wine px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blush">
              Pro
            </span>
          </button>
        </div>
      </div>

      {isPreviewingPro && previewProLabel && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-wine/20 bg-blush/50 px-3.5 py-2.5 text-xs">
          <p className="text-text-primary">
            Previewing <span className="font-semibold">{previewProLabel}</span> · Upgrade to Pro to publish this header style.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onPreviewHeaderLayoutChange?.(null)}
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
        className={`grid grid-cols-2 gap-2.5 ${
          styleTier === 'pro' ? 'sm:grid-cols-3' : 'sm:grid-cols-3 md:grid-cols-5'
        }`}
        role="radiogroup"
        aria-label="Header layout"
      >
        {visibleLayouts.map((opt) => {
          const active = activeHeaderLayout === opt.id;
          const locked = styleTier === 'pro' && !isProUser;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelectLayout(opt.id)}
              className={`relative flex flex-col items-start gap-2 rounded-xl border p-2.5 text-left transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                active
                  ? 'border-ink bg-surface-card ring-1 ring-ink'
                  : locked
                    ? 'border-border-subtle bg-surface-panel/40 hover:border-border-default opacity-90'
                    : 'border-border-subtle bg-surface-card hover:border-border-default'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-2 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white"
                >
                  ✓
                </span>
              )}
              {!active && locked && (
                <span className="absolute top-2 right-2 z-10 inline-flex items-center gap-0.5 rounded-full bg-wine px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blush">
                  <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  PRO
                </span>
              )}

              <div className="flex h-14 w-full items-center justify-center rounded-lg bg-surface-panel px-2">
                <HeaderWireframe id={opt.id} active={active} accentColor={headerBannerColor} />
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

      {styleTier === 'pro' && PRO_LAYOUTS.length > 3 && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            aria-expanded={proExpanded}
            onClick={() => setProExpanded((p) => !p)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border-default bg-surface-card px-3.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span>{proExpanded ? 'Show less' : `See all (${PRO_LAYOUTS.length})`}</span>
            <svg
              className={`w-3.5 h-3.5 transition-transform ${proExpanded ? 'rotate-180' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      )}

      {headerLayout === 'framed' && (
        <div className="pt-1 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-text-secondary">Frame shape</p>
            <span className="text-[11px] text-text-muted">
              {FRAME_SHAPES.find((s) => s.id === frameShape)?.label}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="Sculpted frame shape">
            {FRAME_SHAPES.map((s) => {
              const active = frameShape === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onFrameShapeChange(s.id)}
                  className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border py-2.5 px-1 transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    active
                      ? 'border-ink bg-surface-card ring-1 ring-ink'
                      : 'border-border-subtle bg-surface-card hover:border-border-default'
                  }`}
                >
                  <FrameShapeGlyph shape={s.id} active={active} />
                  <span className="text-[11px] font-medium text-text-primary leading-none">
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {(headerLayout === 'banner' || headerLayout === 'floating_dock' || headerLayout === 'mesh_glow') && (
        <div className="pt-1 space-y-1.5">
          <p className="text-xs font-semibold text-text-secondary">
            {headerLayout === 'mesh_glow' ? 'Glow accent color' : 'Cover color'}
          </p>
          <ColorPill
            hex={headerBannerColor}
            label={headerLayout === 'mesh_glow' ? 'Glow accent color' : 'Header cover color'}
            onChange={onHeaderBannerColorChange}
          />
        </div>
      )}

      {/* Avatar Customization */}
      <div className="rounded-2xl border border-border-subtle bg-surface-card p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-text-primary">Avatar customization</p>
            <p className="text-[11px] text-text-muted">
              {avatarShapeControlledByLayout
                ? `Shape & size are styled by the ${allLayouts.find((l) => l.id === headerLayout)?.label} layout.`
                : 'Adjust size, shape, and border independently from your image crop.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onResetAvatarStyling}
            className="text-[11px] font-medium text-text-muted hover:text-text-primary underline underline-offset-2 shrink-0"
          >
            Reset styling
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-text-muted">Size</p>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-surface-panel p-1 border border-border-subtle">
              {([
                { id: 'sm', label: 'Small' },
                { id: 'md', label: 'Med' },
                { id: 'lg', label: 'Large' },
              ] as const).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  disabled={avatarShapeControlledByLayout}
                  onClick={() => onAvatarSizeChange(s.id)}
                  className={`rounded-lg py-1 text-[11px] font-medium transition-all disabled:opacity-45 ${
                    avatarSize === s.id
                      ? 'bg-surface-card text-text-primary shadow-xs'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-text-muted">Shape</p>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-surface-panel p-1 border border-border-subtle">
              {([
                { id: 'circle', label: 'Circle' },
                { id: 'rounded', label: 'Round' },
                { id: 'square', label: 'Square' },
              ] as const).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  disabled={avatarShapeControlledByLayout}
                  onClick={() => onAvatarShapeChange(s.id)}
                  className={`rounded-lg py-1 text-[11px] font-medium transition-all disabled:opacity-45 ${
                    avatarShape === s.id
                      ? 'bg-surface-card text-text-primary shadow-xs'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-text-muted">Border</p>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-surface-panel p-1 border border-border-subtle">
              {([
                { id: 'none', label: 'None' },
                { id: 'solid', label: 'Solid' },
                { id: 'gradient', label: 'Grad' },
              ] as const).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  disabled={avatarBorderLockedByLayout}
                  onClick={() => onAvatarBorderChange(s.id)}
                  className={`rounded-lg py-1 text-[11px] font-medium transition-all disabled:opacity-45 ${
                    avatarBorder === s.id
                      ? 'bg-surface-card text-text-primary shadow-xs'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {avatarBorder !== 'none' && !avatarBorderLockedByLayout && (
          <div className="pt-1 space-y-1">
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span>Border thickness</span>
              <span className="font-mono">{avatarBorderWidth}px</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={avatarBorderWidth}
              onChange={(e) => onAvatarBorderWidthChange(Number(e.target.value))}
              aria-label="Avatar border thickness"
              className="w-full accent-ink cursor-pointer"
            />
          </div>
        )}
      </div>
    </div>
  );
}
