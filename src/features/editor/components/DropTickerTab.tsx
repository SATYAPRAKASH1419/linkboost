"use client";

import type {
  AnnouncementSettings,
  AnnouncementStyle,
  UserPlan,
} from "@/features/editor/types";
import { PRO_STYLES } from "@/features/editor/data/announcementConstants";
import { AnnouncementPreview } from "@/features/editor/components/AnnouncementPreview";
import { AnnouncementContentSection } from "@/features/editor/components/AnnouncementContentSection";
import { AnnouncementScheduleSection } from "@/features/editor/components/AnnouncementScheduleSection";
import { AnnouncementStyleSection } from "@/features/editor/components/AnnouncementStyleSection";
import { AnnouncementPositionSection } from "@/features/editor/components/AnnouncementPositionSection";
import { AnnouncementColorsSection } from "@/features/editor/components/AnnouncementColorsSection";

interface DropTickerTabProps {
  userPlan: UserPlan;
  settings: AnnouncementSettings;
  previewStyle: AnnouncementStyle | null;
  saveStatus: "saved" | "saving";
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
  saveStatus: _saveStatus,
  canUndo: _canUndo,
  canRedo: _canRedo,
  onUndo: _onUndo,
  onRedo: _onRedo,
  onReset: _onReset,
  onPreviewStyleChange,
  onChange,
}: DropTickerTabProps) {
  const style = previewStyle ?? settings.style;
  const isProUser = userPlan === "pro";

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
      {/* Top Header + Enable Switch */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Spotlight Banner
          </h2>
          <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
            Highlight launches, drops, or live updates on your page.
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={settings.enabled}
          aria-label="Enable Spotlight Banner"
          onClick={() => onChange({ enabled: !settings.enabled })}
          className={`w-11 h-6 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
            settings.enabled
              ? "bg-stone-900 dark:bg-rose-600"
              : "bg-stone-300 dark:bg-zinc-700"
          }`}
        >
          <span
            className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
              settings.enabled ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      <div
        aria-disabled={!settings.enabled}
        inert={!settings.enabled}
        className={`space-y-6 transition-opacity duration-200 ${
          settings.enabled
            ? "opacity-100"
            : "opacity-40 pointer-events-none select-none"
        }`}
      >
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
    </div>
  );
}
