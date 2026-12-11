"use client";

import Link from "next/link";
import { Check, Loader2, SlidersHorizontal } from "lucide-react";
import { ASSETS } from "@/constants/assets";
import {
  STUDIO_CHAPTERS,
  STUDIO_COPY,
  STUDIO_ROUTES,
  type PublishStatus,
} from "@/features/editor/data/studioConfig";
import type { EditorTab } from "@/features/editor/types";

export type { PublishStatus };
export { STUDIO_CHAPTERS };

interface StudioHeaderProps {
  activeTab: EditorTab;
  publishStatus: PublishStatus;
  mobilePane: "canvas" | "inspector";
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
    <header className="min-h-14 sm:h-14 shrink-0 px-4 sm:px-5 lg:px-6 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-4 sm:gap-x-6 lg:gap-x-8 bg-white/90 dark:bg-[#17171A]/90 backdrop-blur-md border-b border-stone-200/80 dark:border-zinc-800 z-30">
      {/* Zone 1: Brand Logo (returns to Dashboard Overview) */}
      <Link
        href={STUDIO_ROUTES.dashboard}
        title={STUDIO_COPY.header.brandTitle}
        className="order-1 h-13 sm:h-auto flex items-center shrink-0 focus:outline-none"
      >
        <img
          src={ASSETS.brand.logoHorizontalLight}
          alt={STUDIO_COPY.header.brandAlt}
          className="h-6 sm:h-7 w-auto dark:hidden"
        />
        <img
          src={ASSETS.brand.logoHorizontalDark}
          alt={STUDIO_COPY.header.brandAlt}
          className="hidden h-6 sm:h-7 w-auto dark:block"
        />
      </Link>

      {/* Zone 2: 5 Clean Single-Line Editor Chapter Tabs */}
      <nav
        aria-label={STUDIO_COPY.header.navAriaLabel}
        className="order-3 sm:order-2 w-full sm:w-auto -mx-4 px-4 sm:mx-0 sm:px-0 border-t sm:border-t-0 border-stone-200/70 dark:border-zinc-800/80 flex items-center justify-between sm:justify-center gap-4 sm:gap-5 lg:gap-6 overflow-x-auto no-scrollbar"
      >
        {STUDIO_CHAPTERS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={active ? "page" : undefined}
              className={`relative py-2.5 sm:py-4 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? "text-stone-950 dark:text-white"
                  : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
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
      <div className="order-2 sm:order-3 flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleMobilePane}
          className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-stone-700 dark:text-zinc-200 whitespace-nowrap cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>{STUDIO_COPY.header.paneToggle[mobilePane]}</span>
        </button>

        <button
          type="button"
          onClick={onPublish}
          disabled={publishStatus === "publishing"}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-60 ${
            publishStatus === "error"
              ? "bg-rose-600 text-white hover:bg-rose-700"
              : "bg-[#161514] dark:bg-white text-white dark:text-[#161514] hover:bg-rose-600 dark:hover:bg-rose-500 dark:hover:text-white"
          }`}
        >
          {publishStatus === "publishing" && (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          )}
          {publishStatus === "published" && (
            <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
          )}
          <span>{STUDIO_COPY.header.publish[publishStatus]}</span>
        </button>
      </div>
    </header>
  );
}
