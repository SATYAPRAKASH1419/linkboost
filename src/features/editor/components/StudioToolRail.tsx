"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Moon,
  Plus,
  Redo2,
  RotateCw,
  Shuffle,
  Sun,
  Undo2,
} from "lucide-react";
import {
  STUDIO_COPY,
  STUDIO_ROUTES,
} from "@/features/editor/data/studioConfig";

interface StudioToolRailProps {
  isFlipped: boolean;
  canUndo: boolean;
  canRedo: boolean;
  studioDeskDark: boolean;
  onAddBlock: () => void;
  onSurpriseMe: () => void;
  onToggleFlip: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onToggleDeskDark: () => void;
}

export function StudioToolRail({
  isFlipped,
  canUndo,
  canRedo,
  studioDeskDark,
  onAddBlock,
  onSurpriseMe,
  onToggleFlip,
  onUndo,
  onRedo,
  onToggleDeskDark,
}: StudioToolRailProps) {
  const themeLabel = studioDeskDark
    ? STUDIO_COPY.rail.themeLight
    : STUDIO_COPY.rail.themeDark;

  return (
    <div className="absolute left-5 top-1/2 -translate-y-1/2 z-20 hidden sm:flex flex-col items-center gap-1.5 p-1.5 rounded-2xl bg-white/95 dark:bg-[#18181B]/95 backdrop-blur-md border border-stone-200/80 dark:border-zinc-800 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.22)]">
      <Link
        href={STUDIO_ROUTES.dashboard}
        title={STUDIO_COPY.rail.backToDashboard}
        aria-label={STUDIO_COPY.rail.backToDashboard}
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 hover:text-stone-950 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
      </Link>

      <div className="w-6 h-px bg-stone-200 dark:bg-zinc-800 my-0.5" />

      <button
        type="button"
        onClick={onAddBlock}
        title={STUDIO_COPY.rail.addBlock}
        aria-label={STUDIO_COPY.rail.addBlock}
        className="w-10 h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
      >
        <Plus className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={onSurpriseMe}
        title={STUDIO_COPY.rail.surpriseMe}
        aria-label={STUDIO_COPY.rail.surpriseMe}
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 hover:text-rose-600 transition-colors cursor-pointer"
      >
        <Shuffle className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={onToggleFlip}
        title={STUDIO_COPY.rail.flipQr}
        aria-label={STUDIO_COPY.rail.flipQrAria}
        aria-pressed={isFlipped}
        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
          isFlipped
            ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
            : "text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800"
        }`}
      >
        <RotateCw className="w-4 h-4" />
      </button>

      <div className="w-6 h-px bg-stone-200 dark:bg-zinc-800 my-0.5" />

      <button
        type="button"
        onClick={onUndo}
        disabled={!canUndo}
        title={STUDIO_COPY.rail.undo}
        aria-label={STUDIO_COPY.rail.undo}
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
      >
        <Undo2 className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={onRedo}
        disabled={!canRedo}
        title={STUDIO_COPY.rail.redo}
        aria-label={STUDIO_COPY.rail.redo}
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
      >
        <Redo2 className="w-4 h-4" />
      </button>

      <div className="w-6 h-px bg-stone-200 dark:bg-zinc-800 my-0.5" />

      <button
        type="button"
        onClick={onToggleDeskDark}
        title={themeLabel}
        aria-label={themeLabel}
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
      >
        {studioDeskDark ? (
          <Sun className="w-4 h-4" />
        ) : (
          <Moon className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}
