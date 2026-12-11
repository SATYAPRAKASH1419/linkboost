"use client";

import {
  Eye,
  LocateFixed,
  Minus,
  Monitor,
  Plus,
  Smartphone,
  Tablet,
  type LucideIcon,
} from "lucide-react";
import {
  STUDIO_COPY,
  STUDIO_DEVICES,
  stepStudioZoom,
  type StudioDeviceMode,
} from "@/features/editor/data/studioConfig";

export type { StudioDeviceMode };

interface StudioBottomBarProps {
  device: StudioDeviceMode;
  zoom: number;
  canResetViewport: boolean;
  onDeviceChange: (device: StudioDeviceMode) => void;
  onZoomChange: (zoom: number) => void;
  onResetViewport: () => void;
  onOpenPreview: () => void;
}

const DEVICE_ICONS: Record<StudioDeviceMode, LucideIcon> = {
  mobile: Smartphone,
  tablet: Tablet,
  desktop: Monitor,
};

export function StudioBottomBar({
  device,
  zoom,
  canResetViewport,
  onDeviceChange,
  onZoomChange,
  onResetViewport,
  onOpenPreview,
}: StudioBottomBarProps) {
  return (
    <div className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 max-w-[calc(100%-24px)] overflow-x-auto no-scrollbar flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-white/95 dark:bg-[#18181B]/95 backdrop-blur-md border border-stone-200/80 dark:border-zinc-800 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.25)]">
      <div
        className="flex items-center gap-0.5"
        role="radiogroup"
        aria-label={STUDIO_COPY.bottomBar.deviceGroupAria}
      >
        {STUDIO_DEVICES.map((d) => {
          const Icon = DEVICE_ICONS[d.id];
          const active = device === d.id;
          return (
            <button
              key={d.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onDeviceChange(d.id)}
              title={d.label}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                  : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{d.label}</span>
            </button>
          );
        })}
      </div>

      <div className="w-px h-5 bg-stone-200 dark:bg-zinc-800" />

      <div className="flex items-center gap-1 px-1">
        <button
          type="button"
          onClick={() => onZoomChange(stepStudioZoom(zoom, -1))}
          aria-label={STUDIO_COPY.bottomBar.zoomOut}
          className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-white cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="text-[11px] font-mono-tabular text-stone-600 dark:text-zinc-300 w-9 text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={() => onZoomChange(stepStudioZoom(zoom, 1))}
          aria-label={STUDIO_COPY.bottomBar.zoomIn}
          className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-white cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="w-px h-5 bg-stone-200 dark:bg-zinc-800" />

      <button
        type="button"
        onClick={onResetViewport}
        disabled={!canResetViewport}
        title={STUDIO_COPY.bottomBar.resetViewportTitle}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-35 disabled:hover:bg-transparent disabled:cursor-default whitespace-nowrap cursor-pointer transition-colors"
      >
        <LocateFixed className="w-3.5 h-3.5" />
        <span className="hidden md:inline">
          {STUDIO_COPY.bottomBar.resetViewport}
        </span>
      </button>

      <div className="w-px h-5 bg-stone-200 dark:bg-zinc-800 shrink-0" />

      <button
        type="button"
        onClick={onOpenPreview}
        title={STUDIO_COPY.bottomBar.previewTitle}
        className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 whitespace-nowrap cursor-pointer shrink-0"
      >
        <Eye className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">
          {STUDIO_COPY.bottomBar.preview}
        </span>
      </button>
    </div>
  );
}
