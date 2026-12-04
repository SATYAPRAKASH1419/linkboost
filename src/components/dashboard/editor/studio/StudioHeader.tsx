'use client';

import Link from 'next/link';
import { Check, Loader2, SlidersHorizontal } from 'lucide-react';
import type { EditorTab } from '../types';

export type PublishStatus = 'idle' | 'publishing' | 'published' | 'error';

export const STUDIO_CHAPTERS: { id: EditorTab; label: string }[] = [
  { id: 'blocks', label: 'Blocks' },
  { id: 'header', label: 'Identity' },
  { id: 'themes', label: 'Appearance' },
  { id: 'ticker', label: 'Spotlight' },
  { id: 'share', label: 'Share Card' },
];

interface StudioHeaderProps {
  activeTab: EditorTab;
  publishStatus: PublishStatus;
  mobilePane: 'canvas' | 'inspector';
  onSelectTab: (tab: EditorTab) => void;
  onPublish: () => void;
  onToggleMobilePane: () => void;
}

export function StudioHeader({
  activeTab,
  publishStatus,
  mobilePane,
  onSelectTab,
  onPublish,
  onToggleMobilePane,
}: StudioHeaderProps) {
  return (
    <header className="h-14 shrink-0 px-4 sm:px-5 lg:px-6 flex items-center justify-between gap-4 sm:gap-8 bg-white/90 dark:bg-[#17171A]/90 backdrop-blur-md border-b border-stone-200/80 dark:border-zinc-800 z-30">
      {/* Zone 1: Single-line Brand Wordmark (returns to Dashboard Overview) */}
      <Link
        href="/dashboard"
        title="Return to Dashboard Overview (reveals main workspace sidebar)"
        className="font-display text-lg font-bold tracking-tight text-stone-900 dark:text-white hover:text-rose-600 transition-colors whitespace-nowrap shrink-0"
      >
        LinkBoost
      </Link>

      {/* Zone 2: 5 Clean Single-Line Editor Chapter Tabs */}
      <nav
        aria-label="Page Studio sections"
        className="flex items-center gap-5 sm:gap-6 overflow-x-auto no-scrollbar"
      >
        {STUDIO_CHAPTERS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`relative py-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'text-stone-950 dark:text-white'
                  : 'text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
              {active && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-rose-600 rounded-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Mobile Pane Switch + Single Primary Action */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleMobilePane}
          className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-stone-700 dark:text-zinc-200 whitespace-nowrap cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>{mobilePane === 'canvas' ? 'Edit' : 'Canvas'}</span>
        </button>

        <button
          type="button"
          onClick={onPublish}
          disabled={publishStatus === 'publishing'}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-60 ${
            publishStatus === 'error'
              ? 'bg-rose-600 text-white hover:bg-rose-700'
              : 'bg-[#161514] dark:bg-white text-white dark:text-[#161514] hover:bg-rose-600 dark:hover:bg-rose-500 dark:hover:text-white'
          }`}
        >
          {publishStatus === 'publishing' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          {publishStatus === 'published' && <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />}
          <span>
            {publishStatus === 'publishing'
              ? 'Publishing…'
              : publishStatus === 'published'
                ? 'Published'
                : publishStatus === 'error'
                  ? 'Retry publish'
                  : 'Publish Page'}
          </span>
        </button>
      </div>
    </header>
  );
}
