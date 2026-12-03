'use client';

import { useRef, useState } from 'react';
import { ColorPill } from '../../ui/EditorIcons';
import type { LogoAlignment, TitleStyle } from '../../types';
import { ToggleSwitch } from './HeaderBioWireframes';

interface TitleDisplaySectionProps {
  displayName: string;
  titleStyle: TitleStyle;
  titleLogoUrl: string | null;
  titleLogoAlt: string;
  showTitleLogo: boolean;
  titleLogoWidth: number;
  titleLogoAlign: LogoAlignment;
  altTitleFont: boolean;
  titleColor: string;
  onTitleStyleChange: (style: TitleStyle) => void;
  onTitleLogoChange: (url: string | null) => void;
  onTitleLogoAltChange: (alt: string) => void;
  onShowTitleLogoChange: (show: boolean) => void;
  onTitleLogoWidthChange: (width: number) => void;
  onTitleLogoAlignChange: (align: LogoAlignment) => void;
  onAltTitleFontChange: (v: boolean) => void;
  onTitleColorChange: (c: string) => void;
}

export function TitleDisplaySection({
  displayName,
  titleStyle,
  titleLogoUrl,
  titleLogoAlt,
  showTitleLogo,
  titleLogoWidth,
  titleLogoAlign,
  altTitleFont,
  titleColor,
  onTitleStyleChange,
  onTitleLogoChange,
  onTitleLogoAltChange,
  onShowTitleLogoChange,
  onTitleLogoWidthChange,
  onTitleLogoAlignChange,
  onAltTitleFontChange,
  onTitleColorChange,
}: TitleDisplaySectionProps) {
  const [logoUploadError, setLogoUploadError] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setLogoUploadError(null);
    const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
    if (!allowed.includes(file.type)) {
      setLogoUploadError('Unsupported logo format. Use PNG, SVG, JPG, or WebP.');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setLogoUploadError('Logo file exceeds 3 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') onTitleLogoChange(reader.result);
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="border-t border-border-subtle pt-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
            04 · Title Display
          </p>
          <p className="text-sm font-semibold text-text-primary mt-0.5">Title display</p>
        </div>
        <div
          className="inline-flex items-center gap-1 rounded-xl bg-surface-panel p-1 border border-border-subtle"
          role="radiogroup"
          aria-label="Title style"
        >
          {([
            { id: 'text', label: 'Text' },
            { id: 'logo', label: 'Wordmark / Logo' },
          ] as const).map((opt) => {
            const active = titleStyle === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onTitleStyleChange(opt.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                  active
                    ? 'bg-surface-card text-text-primary shadow-xs'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {titleStyle === 'text' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-card px-3.5 py-2.5">
            <p className="text-xs font-medium text-text-primary">Editorial serif font</p>
            <ToggleSwitch
              checked={altTitleFont}
              label="Use editorial title font"
              onChange={onAltTitleFontChange}
            />
          </div>

          <ColorPill hex={titleColor} label="Title color" onChange={onTitleColorChange} />
        </div>
      ) : (
        <div className="space-y-3">
          {logoUploadError && (
            <p role="alert" className="rounded-xl border border-brand/30 bg-blush/50 px-3 py-2 text-xs text-brand">
              {logoUploadError}
            </p>
          )}
          <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface-card p-3">
            <div className="flex h-11 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface-panel px-2">
              {titleLogoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={titleLogoUrl}
                  alt={titleLogoAlt || 'Wordmark preview'}
                  className="max-h-8 max-w-full object-contain"
                />
              ) : (
                <span className="text-[11px] font-medium text-text-subtle">No logo</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-text-primary">
                {titleLogoUrl ? 'Wordmark uploaded' : 'Upload wordmark or logo'}
              </p>
              <p className="text-[11px] text-text-muted">Transparent PNG or SVG works best.</p>
            </div>
            <input
              ref={logoInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={handleLogoUpload}
              className="sr-only"
              aria-label="Upload wordmark logo"
            />
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => logoInputRef.current?.click()}
                className="h-8 rounded-lg border border-border-default bg-surface-panel px-2.5 text-xs font-medium text-text-primary hover:bg-surface-subtle"
              >
                {titleLogoUrl ? 'Replace' : 'Upload'}
              </button>
              {titleLogoUrl && (
                <button
                  type="button"
                  onClick={() => onTitleLogoChange(null)}
                  className="h-8 rounded-lg px-2 text-xs font-medium text-text-muted hover:bg-blush hover:text-brand"
                >
                  Remove
                </button>
              )}
            </div>
          </div>

          {titleLogoUrl && (
            <div className="space-y-3 rounded-xl border border-border-subtle bg-surface-card p-3">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-text-secondary">Show logo</span>
                  <ToggleSwitch
                    checked={showTitleLogo}
                    label="Show wordmark logo"
                    onChange={onShowTitleLogoChange}
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-text-muted">
                    <span>Width</span>
                    <span className="font-mono">{titleLogoWidth}px</span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={180}
                    step={5}
                    value={titleLogoWidth}
                    onChange={(e) => onTitleLogoWidthChange(Number(e.target.value))}
                    aria-label="Logo width"
                    className="w-full accent-ink cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] text-text-muted">Alignment</p>
                  <div className="grid grid-cols-3 gap-1 rounded-lg bg-surface-panel p-0.5 border border-border-subtle">
                    {(['left', 'center', 'right'] as const).map((align) => (
                      <button
                        key={align}
                        type="button"
                        onClick={() => onTitleLogoAlignChange(align)}
                        className={`rounded-md py-1 text-[11px] font-medium capitalize transition-all ${
                          titleLogoAlign === align
                            ? 'bg-surface-card text-text-primary shadow-xs'
                            : 'text-text-muted hover:text-text-primary'
                        }`}
                      >
                        {align}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="logo-alt-text" className="block text-[11px] font-medium text-text-muted mb-1">
                  Accessible alt text
                </label>
                <input
                  id="logo-alt-text"
                  type="text"
                  maxLength={60}
                  value={titleLogoAlt}
                  onChange={(e) => onTitleLogoAltChange(e.target.value)}
                  placeholder={displayName.trim() || 'Brand wordmark'}
                  className="w-full h-8 rounded-lg border border-border-default bg-surface-panel/40 px-2.5 text-xs text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
