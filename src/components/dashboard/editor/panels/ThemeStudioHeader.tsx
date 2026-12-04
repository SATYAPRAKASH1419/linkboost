'use client';

import { useState } from 'react';

interface ThemeStudioHeaderProps {
  saveStatus: 'saved' | 'saving';
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
}

export function ThemeStudioHeader({
  saveStatus,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onReset,
}: ThemeStudioHeaderProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-semibold text-text-primary tracking-tight">
              Theme &amp; Appearance
            </h2>
            <span
              className="rounded-full border border-border-subtle bg-surface-panel px-2 py-0.5 text-[10px] font-medium text-text-muted"
              aria-live="polite"
            >
              {saveStatus === 'saving' ? 'Saving...' : 'Saved locally'}
            </span>
          </div>
          <p className="text-xs text-text-muted mt-0.5">
            Craft your page&apos;s visual identity — presets, wallpaper, buttons, typography, and colors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            aria-label="Undo Theme change"
            title="Undo"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-subtle bg-surface-card px-2 text-xs font-medium text-text-secondary hover:border-border-default hover:text-text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 7v6h6" />
              <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            aria-label="Redo Theme change"
            title="Redo"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-subtle bg-surface-card px-2 text-xs font-medium text-text-secondary hover:border-border-default hover:text-text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 7v6h-6" />
              <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setConfirmReset((v) => !v)}
            className="inline-flex h-8 items-center rounded-lg border border-border-subtle bg-surface-card px-2.5 text-xs font-medium text-text-muted hover:border-border-default hover:text-text-primary transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {confirmReset && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300/70 bg-amber-50/70 px-3.5 py-2.5 text-xs">
          <span className="font-medium text-amber-950">
            Reset theme, wallpaper, buttons, and colors back to Porcelain defaults?
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onReset();
                setConfirmReset(false);
              }}
              className="rounded-lg bg-ink px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-ink-soft"
            >
              Confirm reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg border border-border-default bg-surface-card px-2.5 py-1 text-[11px] font-medium text-text-secondary hover:text-text-primary"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
