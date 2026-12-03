'use client';

import { useState } from 'react';
import type {
  AnnouncementSettings,
  AnnouncementStyle,
  UserPlan,
} from '../types';
import { PRO_STYLES } from './announcement/announcementConstants';
import { AnnouncementPreview } from './announcement/AnnouncementPreview';
import { AnnouncementContentSection } from './announcement/AnnouncementContentSection';
import { AnnouncementScheduleSection } from './announcement/AnnouncementScheduleSection';
import { AnnouncementStyleSection } from './announcement/AnnouncementStyleSection';
import { AnnouncementPositionSection } from './announcement/AnnouncementPositionSection';
import { AnnouncementColorsSection } from './announcement/AnnouncementColorsSection';

interface DropTickerTabProps {
  userPlan: UserPlan;
  settings: AnnouncementSettings;
  previewStyle: AnnouncementStyle | null;
  saveStatus: 'saved' | 'saving';
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onPreviewStyleChange: (style: AnnouncementStyle | null) => void;
  onChange: (patch: Partial<AnnouncementSettings>) => void;
}

export function DropTickerTab({
  userPlan,
  settings,
  previewStyle,
  saveStatus,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onReset,
  onPreviewStyleChange,
  onChange,
}: DropTickerTabProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const style = previewStyle ?? settings.style;
  const isProUser = userPlan === 'pro';

  function handleSelectStyle(id: AnnouncementStyle) {
    const isProStyle = PRO_STYLES.some((s) => s.id === id);
    if (isProStyle && !isProUser) {
      onPreviewStyleChange(id);
      if (!settings.enabled) onChange({ enabled: true });
      return;
    }
    onPreviewStyleChange(null);
    onChange({ style: id, enabled: true });
  }

  return (
    <div className="space-y-6">
      {/* Top Header + Save Status + Undo/Redo/Reset + Enable Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-semibold text-text-primary tracking-tight">
              Announcement
            </h2>
            <span className="rounded-full bg-wine px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blush">
              Pro
            </span>
            <span
              className="rounded-full border border-border-subtle bg-surface-panel px-2 py-0.5 text-[10px] font-medium text-text-muted"
              aria-live="polite"
            >
              {saveStatus === 'saving' ? 'Saving...' : 'Saved locally'}
            </span>
          </div>
          <p className="text-xs text-text-muted mt-0.5">
            Highlight launches, limited offers, or live updates on your page.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            aria-label="Undo Announcement change"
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
            aria-label="Redo Announcement change"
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

          <button
            type="button"
            role="switch"
            aria-checked={settings.enabled}
            aria-label="Enable Announcement"
            onClick={() => onChange({ enabled: !settings.enabled })}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              settings.enabled ? 'bg-ink' : 'bg-border-default'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                settings.enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {confirmReset && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-default bg-surface-panel/80 px-4 py-3 text-xs"
        >
          <p className="text-text-primary">
            <span className="font-semibold">Reset Announcement?</span> Restores default announcement style, position, and colors.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="h-7 rounded-lg px-2.5 font-medium text-text-muted hover:bg-surface-card hover:text-text-primary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onReset();
                setConfirmReset(false);
              }}
              className="h-7 rounded-lg bg-ink px-3 font-semibold text-white hover:bg-ink-soft"
            >
              Reset
            </button>
          </div>
        </div>
      )}

      <AnnouncementPreview settings={settings} style={style} />

      <AnnouncementContentSection
        text={settings.text}
        badge={settings.badge}
        ctaLabel={settings.ctaLabel}
        ctaUrl={settings.ctaUrl}
        style={style}
        onChange={onChange}
      />

      <AnnouncementScheduleSection
        scheduleEnabled={settings.scheduleEnabled}
        startsAt={settings.startsAt}
        endsAt={settings.endsAt}
        onChange={onChange}
      />

      <AnnouncementStyleSection
        style={style}
        previewStyle={previewStyle}
        bgColor={settings.bgColor}
        isProUser={isProUser}
        onSelectStyle={handleSelectStyle}
        onPreviewStyleChange={onPreviewStyleChange}
      />

      <AnnouncementPositionSection
        position={settings.position}
        style={style}
        speed={settings.speed}
        align={settings.align}
        bgColor={settings.bgColor}
        onChange={onChange}
      />

      <AnnouncementColorsSection
        bgColor={settings.bgColor}
        bgGradient={settings.bgGradient}
        textColor={settings.textColor}
        onChange={onChange}
      />
    </div>
  );
}
