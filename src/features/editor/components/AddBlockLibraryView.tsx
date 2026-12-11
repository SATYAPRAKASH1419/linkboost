"use client";

import type { RefObject } from "react";
import {
  BlockKindIcon,
  CategoryIcon,
} from "@/features/editor/components/BlockKindIcon";
import {
  MODAL_CATEGORIES,
  getCatalogItem,
  type BlockCatalogItem,
} from "@/features/editor/data/catalogHelpers";
import type { BlockCategory, BlockKind } from "@/features/editor/types";

const QUICK_START_ITEMS: {
  kind: BlockKind;
  eyebrow: string;
  title: string;
  hint: string;
}[] = [
  {
    kind: "link",
    eyebrow: "Most used",
    title: "Smart Link",
    hint: "Button, featured card, or poster",
  },
  {
    kind: "digital_product",
    eyebrow: "Monetize",
    title: "Product or Offer",
    hint: "Sell files, 1:1 calls, or courses",
  },
  {
    kind: "contact_form",
    eyebrow: "Capture leads",
    title: "Contact Form",
    hint: "Collect inquiries or emails inline",
  },
];

interface AddBlockLibraryViewProps {
  query: string;
  activeCategory: BlockCategory;
  searchInputRef: RefObject<HTMLInputElement | null>;
  urlDetection: {
    item: BlockCatalogItem;
    normalizedUrl: string;
    suggestedTitle: string;
  } | null;
  groupedSections: { label: string; items: BlockCatalogItem[] }[];
  onQueryChange: (q: string) => void;
  onCategoryChange: (cat: BlockCategory) => void;
  onSelectItem: (
    item: BlockCatalogItem,
    prefill?: { url?: string; title?: string; thumbnailUrl?: string },
  ) => void;
}

export function AddBlockLibraryView({
  query,
  activeCategory,
  searchInputRef,
  urlDetection,
  groupedSections,
  onQueryChange,
  onCategoryChange,
  onSelectItem,
}: AddBlockLibraryViewProps) {
  const trimmedQuery = query.trim();

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <div className="border-b border-border-subtle bg-surface-card px-5 pt-3.5 pb-3 space-y-3">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <svg
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Paste a URL (YouTube, Spotify, Instagram...) or search blocks"
              className="h-10 w-full rounded-xl bg-surface-panel pl-10 pr-4 text-xs sm:text-sm text-text-primary placeholder:text-text-muted border border-border-subtle focus:border-ink focus:bg-surface-card focus:outline-none transition-colors"
            />
          </div>
          {trimmedQuery && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              className="h-10 rounded-xl border border-border-default bg-surface-card px-3 text-xs font-medium text-text-secondary hover:text-text-primary"
            >
              Clear
            </button>
          )}
        </div>

        {!trimmedQuery && (
          <nav
            aria-label="Block categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {MODAL_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all ${
                    active
                      ? "bg-ink text-white shadow-xs"
                      : "bg-surface-panel text-text-secondary hover:bg-surface-panel/80 hover:text-text-primary"
                  }`}
                >
                  <CategoryIcon
                    category={cat.id}
                    className="w-3.5 h-3.5 shrink-0"
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        {urlDetection && (
          <div className="rounded-2xl border border-ink/25 bg-blush/35 p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <BlockKindIcon kind={urlDetection.item.kind} />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-text-primary">
                  Smart match: {urlDetection.item.title}
                </p>
                <p className="truncate text-[11px] text-text-muted">
                  {urlDetection.normalizedUrl}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onSelectItem(urlDetection.item, {
                  url: urlDetection.normalizedUrl,
                  title: urlDetection.suggestedTitle,
                })
              }
              className="shrink-0 rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-white hover:bg-ink-soft"
            >
              Configure & add
            </button>
          </div>
        )}

        {!trimmedQuery && activeCategory === "suggested" && (
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-text-subtle">
              Quick start
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {QUICK_START_ITEMS.map((qs) => {
                const item = getCatalogItem(qs.kind);
                if (!item) return null;
                return (
                  <button
                    key={qs.kind}
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="group flex flex-col justify-between gap-2.5 rounded-2xl border border-border-default bg-surface-panel/60 p-3.5 text-left transition-all hover:border-ink/40 hover:bg-surface-card hover:shadow-xs"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="rounded-md bg-surface-card px-2 py-0.5 text-[10px] font-semibold text-text-secondary border border-border-subtle">
                        {qs.eyebrow}
                      </span>
                      <BlockKindIcon kind={qs.kind} size="sm" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-primary group-hover:text-ink">
                        {qs.title}
                      </p>
                      <p className="text-[11px] text-text-muted mt-0.5">
                        {qs.hint}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {groupedSections.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border-default p-8 text-center">
            <p className="text-sm font-semibold text-text-primary">
              No matching blocks found
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Try searching for YouTube, coaching, form, event, or paste any
              URL.
            </p>
          </div>
        ) : (
          groupedSections.map((group) => (
            <div key={group.label || "default"} className="space-y-2">
              {group.label && (
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-text-subtle">
                    {group.label}
                  </p>
                  <span className="text-[11px] text-text-subtle">
                    {group.items.length}
                  </span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {group.items.map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="group flex items-start gap-3 rounded-2xl border border-border-subtle bg-surface-card p-3 text-left transition-all hover:border-ink/35 hover:bg-surface-panel/50 hover:shadow-xs"
                  >
                    <BlockKindIcon kind={item.kind} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs sm:text-sm font-semibold text-text-primary">
                          {item.title}
                        </p>
                        <span className="shrink-0 text-[11px] font-medium text-text-subtle opacity-0 group-hover:opacity-100 transition-opacity">
                          Add Ã¢â€ â€™
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-text-muted">
                        {item.description}
                      </p>
                      {item.badge && (
                        <span className="mt-1.5 inline-flex rounded-full bg-blush px-2 py-0.5 text-[10px] font-semibold text-brand">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
