'use client';

import { Eye, LocateFixed, Minus, Monitor, Plus, Smartphone, Tablet } from 'lucide-react';

export type StudioDeviceMode = 'mobile' | 'tablet' | 'desktop';

interface StudioBottomBarProps {
  device: StudioDeviceMode;
  zoom: number;
  canResetViewport: boolean;
  onDeviceChange: (device: StudioDeviceMode) => void;
  onZoomChange: (zoom: number) => void;
  onResetViewport: () => void;
  onOpenPreview: () => void;
}

const DEVICES = [
  { id: 'mobile', label: 'Mobile', icon: Smartphone },
  { id: 'tablet', label: 'Tablet', icon: Tablet },
  { id: 'desktop', label: 'Desktop', icon: Monitor },
] as const;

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
    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 p-1.5 rounded-2xl bg-white/95 dark:bg-[#18181B]/95 backdrop-blur-md border border-stone-200/80 dark:border-zinc-800 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.25)]">
      <div className="flex items-center gap-0.5" role="radiogroup" aria-label="Canvas device frame">
        {DEVICES.map((d) => {
          const Icon = d.icon;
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
                  ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
                  : 'text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white'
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
          onClick={() => onZoomChange(Math.max(0.75, Number((zoom - 0.1).toFixed(2))))}
          aria-label="Zoom out"
          className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-white cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="text-[11px] font-mono-tabular text-stone-600 dark:text-zinc-300 w-9 text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={() => onZoomChange(Math.min(1.15, Number((zoom + 0.1).toFixed(2))))}
          aria-label="Zoom in"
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
        title="Bring device back into viewport at default size"
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-35 disabled:hover:bg-transparent disabled:cursor-default whitespace-nowrap cursor-pointer transition-colors"
      >
        <LocateFixed className="w-3.5 h-3.5" />
        <span className="hidden md:inline">Bring into viewport</span>
      </button>

      <div className="w-px h-5 bg-stone-200 dark:bg-zinc-800 hidden sm:block" />

      <button
        type="button"
        onClick={onOpenPreview}
        className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
      >
        <Eye className="w-3.5 h-3.5" />
        <span>Preview</span>
      </button>
    </div>
  );
}
