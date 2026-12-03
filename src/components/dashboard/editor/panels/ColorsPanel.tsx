// ─── Colors sub-panel ────────────────────────────────────────────────────────

import { ColorPill } from '../ui/EditorIcons';
import type { DesignState, DesignSetters } from '../types';
import { getButtonShadowCss } from '../preview/previewPalettes';
import {
  COLOR_HARMONIES,
  getContrastBadge,
  getContrastRatio,
  pickAccessibleTextColor,
} from './themeUtils';

interface Props {
  state: DesignState;
  setters: DesignSetters;
}

export function ColorsPanel({ state, setters }: Props) {
  const shadowColor = state.btnShadowColor || '#18181B';
  const rows: {
    label: string;
    desc: string;
    hex: string;
    onChange: (v: string) => void;
  }[] = [
    { label: 'Background', desc: 'Main canvas surface', hex: state.bgColor, onChange: setters.setBgColor },
    { label: 'Buttons', desc: 'Link & product cards', hex: state.btnColor, onChange: setters.setBtnColor },
    { label: 'Button text', desc: 'Labels inside buttons', hex: state.btnTextColor, onChange: setters.setBtnTextColor },
    { label: 'Button shadow', desc: 'Elevation & hard offset', hex: shadowColor, onChange: (c) => setters.setBtnShadowColor?.(c) },
    { label: 'Page text', desc: 'Bio, handle & details', hex: state.pageTextColor, onChange: setters.setPageTextColor },
    { label: 'Title', desc: 'Profile display name', hex: state.titleColor, onChange: setters.setTitleColor },
  ];

  const pageContrast = getContrastBadge(
    getContrastRatio(state.pageTextColor, state.bgColor),
  );
  const btnContrast = getContrastBadge(
    getContrastRatio(state.btnTextColor, state.btnColor),
  );

  function handleInvertButtonColors() {
    const prevBtn = state.btnColor;
    const prevText = state.btnTextColor;
    setters.setBtnColor(prevText);
    setters.setBtnTextColor(prevBtn);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">Color Tokens</h3>
          <p className="text-xs text-text-muted mt-0.5">
            Fine-tune every color token and verify WCAG readability.
          </p>
        </div>
        <button
          type="button"
          onClick={handleInvertButtonColors}
          className="inline-flex h-8 items-center rounded-lg border border-border-subtle bg-surface-card px-2.5 text-[11px] font-medium text-text-secondary hover:border-border-default hover:text-text-primary transition-colors shrink-0"
        >
          Swap button colors
        </button>
      </div>

      {/* Live Mini Card Preview */}
      <div
        className="rounded-xl border border-border-subtle p-4 flex flex-col items-center gap-2.5 transition-colors"
        style={{ backgroundColor: state.bgColor }}
      >
        <div className="text-center">
          <p className="text-sm font-bold leading-tight" style={{ color: state.titleColor }}>
            Creator Studio
          </p>
          <p className="text-[11px] opacity-80 mt-0.5" style={{ color: state.pageTextColor }}>
            Live palette preview across text &amp; buttons
          </p>
        </div>
        <div
          className="w-full max-w-[240px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all"
          style={{
            backgroundColor: state.btnColor,
            color: state.btnTextColor,
            boxShadow: getButtonShadowCss(state.btnShadow, shadowColor),
            border: '1.5px solid rgba(0,0,0,0.06)',
          }}
        >
          <span>Sample link button</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </div>
      </div>

      {/* Quick Harmonies */}
      <div>
        <p className="text-xs font-semibold text-text-secondary mb-2">1-click harmonies</p>
        <div className="flex flex-wrap gap-1.5">
          {COLOR_HARMONIES.map((h) => {
            const active =
              state.bgColor.toUpperCase() === h.bg.toUpperCase() &&
              state.btnColor.toUpperCase() === h.btn.toUpperCase() &&
              state.btnTextColor.toUpperCase() === h.btnText.toUpperCase();
            return (
              <button
                key={h.name}
                type="button"
                onClick={() => {
                  setters.setBgColor(h.bg);
                  setters.setBtnColor(h.btn);
                  setters.setBtnTextColor(h.btnText);
                  setters.setBtnShadowColor?.(h.shadow);
                  setters.setPageTextColor(h.text);
                  setters.setTitleColor(h.text);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? 'border-ink bg-surface-subtle text-text-primary font-semibold'
                    : 'border-border-subtle bg-surface-card text-text-secondary hover:border-border-default'
                }`}
              >
                <span className="flex -space-x-1">
                  <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: h.bg }} />
                  <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: h.btn }} />
                  <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: h.btnText }} />
                </span>
                <span>{h.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Token rows */}
      <div className="rounded-xl border border-border-subtle bg-surface-panel/30 divide-y divide-border-subtle px-3.5">
        {rows.map(({ label, desc, hex, onChange }) => (
          <div key={label} className="flex flex-wrap items-center justify-between gap-2.5 py-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-text-primary">{label}</p>
              <p className="text-[11px] text-text-muted">{desc}</p>
            </div>
            <ColorPill hex={hex} label={label} onChange={onChange} />
          </div>
        ))}
      </div>

      {/* Contrast Summary */}
      <div className="rounded-xl border border-border-subtle bg-surface-panel/40 p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-text-primary">Accessibility contrast</p>
          {(pageContrast.tone === 'poor' || btnContrast.tone === 'poor') && (
            <button
              type="button"
              onClick={() => {
                if (pageContrast.tone === 'poor') {
                  const fixed = pickAccessibleTextColor(state.bgColor);
                  setters.setPageTextColor(fixed);
                  setters.setTitleColor(fixed);
                }
                if (btnContrast.tone === 'poor') {
                  setters.setBtnTextColor(pickAccessibleTextColor(state.btnColor));
                }
              }}
              className="text-[11px] font-semibold text-brand hover:underline"
            >
              Auto-fix low contrast
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            { label: 'Page text / BG', badge: pageContrast },
            { label: 'Btn text / Btn', badge: btnContrast },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-card px-2.5 py-1.5 text-[11px]"
            >
              <span className="text-text-secondary">{item.label}</span>
              <span
                className={`font-mono font-semibold ${
                  item.badge.tone === 'good'
                    ? 'text-emerald-700'
                    : item.badge.tone === 'warn'
                      ? 'text-amber-700'
                      : 'text-brand'
                }`}
              >
                {item.badge.ratioText}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
