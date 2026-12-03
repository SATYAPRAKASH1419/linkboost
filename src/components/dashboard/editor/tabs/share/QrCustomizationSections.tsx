'use client';

import {
  DEFAULT_QR_SETTINGS,
  QR_STYLE_PRESETS,
  type QrBadgeStyle,
  type QrCodeSettings,
  type QrEyeStyle,
  type QrModuleStyle,
  type QrShineEffect,
  type QrShineTint,
} from '../../types';
import { QrCodeSvg } from '../../qr/QrCodeSvg';
import { ColorRow, OptionGroup, ToggleRow } from './QrControlsPrimitives';

interface QrCustomizationSectionsProps {
  qrSettings: QrCodeSettings;
  fullUrl: string;
  initialChar: string;
  scanState: 'checking' | 'ok' | 'warn' | 'unavailable';
  onChange: (patch: Partial<QrCodeSettings>) => void;
}

export function QrCustomizationSections({
  qrSettings,
  fullUrl,
  initialChar,
  scanState,
  onChange,
}: QrCustomizationSectionsProps) {
  return (
    <>
      {/* QR Style Presets */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">Style</h3>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-text-muted">
            <span className="rounded-full bg-wine px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-blush">
              Pro
            </span>
            <span>styles</span>
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {QR_STYLE_PRESETS.map((preset) => {
            const active = qrSettings.style === preset.id;
            const thumbSettings: QrCodeSettings = {
              ...DEFAULT_QR_SETTINGS,
              ...preset.settings,
              style: preset.id,
            };
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onChange({ ...preset.settings, style: preset.id })}
                className={`group relative flex flex-col items-center gap-1.5 rounded-2xl border p-2 text-center transition-all ${
                  active
                    ? 'border-ink bg-surface-card ring-1 ring-ink shadow-sm'
                    : 'border-border-subtle bg-surface-card hover:border-border-default'
                }`}
              >
                <div className="relative w-full aspect-square overflow-hidden rounded-xl bg-surface-panel p-1">
                  <QrCodeSvg
                    settings={thumbSettings}
                    url={fullUrl}
                    initialChar={initialChar}
                    still
                    ariaLabel={`${preset.name} QR preset`}
                  />
                  {preset.pro && (
                    <span className="absolute top-1 right-1 rounded-full bg-wine px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-blush">
                      Pro
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-text-primary leading-tight">
                  {preset.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Caption */}
      <div className="rounded-2xl border border-border-subtle bg-surface-card p-4">
        <label className="block space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-text-primary">Caption</span>
            <span className="font-mono text-[11px] text-text-muted">
              {qrSettings.caption.length}/32
            </span>
          </div>
          <input
            type="text"
            maxLength={32}
            value={qrSettings.caption}
            onChange={(e) => onChange({ caption: e.target.value })}
            placeholder="Scan to open my page"
            className="w-full rounded-xl border border-border-subtle bg-surface-input px-3 py-2 text-xs text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
          />
        </label>
      </div>

      {/* Live Scan Check */}
      {scanState !== 'unavailable' && (
        <div
          className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold ${
            scanState === 'warn'
              ? 'border border-dashed border-ink bg-surface-panel text-text-primary'
              : 'border border-border-subtle bg-surface-panel text-text-primary'
          }`}
        >
          <span
            className={`h-2.5 w-2.5 shrink-0 ${
              scanState === 'ok'
                ? 'rounded-full bg-emerald-600'
                : scanState === 'warn'
                  ? 'rotate-45 rounded-[2px] border-2 border-ink'
                  : 'rounded-full border-2 border-ink animate-pulse'
            }`}
            aria-hidden="true"
          />
          <span>
            {scanState === 'checking'
              ? 'Checking scan…'
              : scanState === 'ok'
                ? 'Scan check passed'
                : 'May not scan. Try stronger contrast or a fuller shape.'}
          </span>
        </div>
      )}

      {/* Shape Controls */}
      <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface-card p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">Style Details</h3>
        <OptionGroup<QrModuleStyle>
          label="Dots"
          value={qrSettings.moduleStyle}
          options={[
            { id: 'square', label: 'Square' },
            { id: 'rounded', label: 'Round' },
            { id: 'dots', label: 'Dots' },
            { id: 'diamond', label: 'Diamond' },
          ]}
          onSelect={(moduleStyle) => onChange({ moduleStyle, style: 'custom' })}
        />
        <OptionGroup<QrEyeStyle>
          label="Corners"
          value={qrSettings.eyeStyle}
          options={[
            { id: 'square', label: 'Square' },
            { id: 'rounded', label: 'Round' },
            { id: 'circle', label: 'Circle' },
          ]}
          onSelect={(eyeStyle) => onChange({ eyeStyle, style: 'custom' })}
        />
        <OptionGroup<QrBadgeStyle>
          label="Centre"
          value={qrSettings.badge}
          options={[
            { id: 'none', label: 'None' },
            { id: 'initial', label: 'Initial' },
            { id: 'mark', label: 'LinkBoost' },
          ]}
          onSelect={(badge) => onChange({ badge, style: 'custom' })}
        />
      </div>

      {/* Shine Controls */}
      <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface-card p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">Shine</h3>
        <OptionGroup<QrShineEffect>
          label="Effect"
          value={qrSettings.shine}
          options={[
            { id: 'off', label: 'Off' },
            { id: 'sweep', label: 'Sweep' },
            { id: 'sparkle', label: 'Sparkle' },
          ]}
          onSelect={(shine) => onChange({ shine })}
        />
        {qrSettings.shine !== 'off' && (
          <div className="space-y-3 pt-1">
            <label className="block space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-text-secondary">Strength</span>
                <span className="font-mono text-[11px] text-text-muted">{qrSettings.shineStrength}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={qrSettings.shineStrength}
                onChange={(e) => onChange({ shineStrength: Number(e.target.value) })}
                className="w-full accent-ink"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-text-secondary">Speed</span>
                <span className="font-mono text-[11px] text-text-muted">{qrSettings.shineSpeed}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={qrSettings.shineSpeed}
                onChange={(e) => onChange({ shineSpeed: Number(e.target.value) })}
                className="w-full accent-ink"
              />
            </label>
            <OptionGroup<QrShineTint>
              label="Tint"
              value={qrSettings.shineTint}
              options={[
                { id: 'white', label: 'White' },
                { id: 'gold', label: 'Gold' },
                { id: 'prism', label: 'Prism' },
              ]}
              onSelect={(shineTint) => onChange({ shineTint })}
            />
          </div>
        )}
      </div>

      {/* Colour Controls */}
      <div className="space-y-2.5 rounded-2xl border border-border-subtle bg-surface-card p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">Colour</h3>
        <ColorRow
          label="Foreground"
          value={qrSettings.fgColor}
          onChange={(fgColor) => onChange({ fgColor, style: 'custom' })}
        />
        <ToggleRow
          label="Gradient"
          checked={qrSettings.gradient}
          onToggle={() => onChange({ gradient: !qrSettings.gradient, style: 'custom' })}
        />
        {qrSettings.gradient && (
          <ColorRow
            label="Second colour"
            value={qrSettings.fgColor2}
            onChange={(fgColor2) => onChange({ fgColor2, style: 'custom' })}
          />
        )}
        <ToggleRow
          label="Colourful corners"
          checked={qrSettings.colorfulCorners}
          onToggle={() =>
            onChange({ colorfulCorners: !qrSettings.colorfulCorners, style: 'custom' })
          }
        />
        <ColorRow
          label="Background"
          value={qrSettings.bgColor}
          onChange={(bgColor) => onChange({ bgColor, style: 'custom' })}
        />
      </div>
    </>
  );
}
