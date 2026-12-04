'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  Eye,
  Moon,
  Plus,
  Redo2,
  RotateCw,
  Shuffle,
  Sun,
  Undo2,
} from 'lucide-react';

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
  onOpenPreview: () => void;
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
  onOpenPreview,
}: StudioToolRailProps) {
  return (
    <div className="absolute left-5 top-1/2 -translate-y-1/2 z-20 hidden sm:flex flex-col items-center gap-1.5 p-1.5 rounded-2xl bg-white/95 dark:bg-[#18181B]/95 backdrop-blur-md border border-stone-200/80 dark:border-zinc-800 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.22)]">
      <Link
        href="/dashboard"
        title="Back to Dashboard Sidebar"
        aria-label="Back to Dashboard Sidebar"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 hover:text-stone-950 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
      </Link>

      <div className="w-6 h-px bg-stone-200 dark:bg-zinc-800 my-0.5" />

      <button
        type="button"
        onClick={onAddBlock}
        title="Add block to canvas"
        aria-label="Add block to canvas"
        className="w-10 h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
      >
        <Plus className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={onSurpriseMe}
        title="Shuffle artistic vibe (Surprise me)"
        aria-label="Shuffle artistic vibe"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 hover:text-rose-600 transition-colors cursor-pointer"
      >
        <Shuffle className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={onToggleFlip}
        title="Flip 180° to QR Share Card"
        aria-label="Flip 180 degrees to QR Share Card"
        aria-pressed={isFlipped}
        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
          isFlipped
            ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
            : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800'
        }`}
      >
        <RotateCw className="w-4 h-4" />
      </button>

      <div className="w-6 h-px bg-stone-200 dark:bg-zinc-800 my-0.5" />

      <button
        type="button"
        onClick={onUndo}
        disabled={!canUndo}
        title="Undo"
        aria-label="Undo"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
      >
        <Undo2 className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={onRedo}
        disabled={!canRedo}
        title="Redo"
        aria-label="Redo"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
      >
        <Redo2 className="w-4 h-4" />
      </button>

      <div className="w-6 h-px bg-stone-200 dark:bg-zinc-800 my-0.5" />

      <button
        type="button"
        onClick={onToggleDeskDark}
        title={studioDeskDark ? 'Switch to Daylight Studio Desk' : 'Switch to Darkroom Desk'}
        aria-label={studioDeskDark ? 'Switch to Daylight Studio Desk' : 'Switch to Darkroom Desk'}
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
      >
        {studioDeskDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      <button
        type="button"
        onClick={onOpenPreview}
        title="Full-screen Presentation Preview"
        aria-label="Full-screen Presentation Preview"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
      >
        <Eye className="w-4 h-4" />
      </button>
    </div>
  );
}
