"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { BlockCoreDraft } from "@/features/editor/components/BlockFieldsForm";
import { AddBlockConfigView } from "@/features/editor/components/AddBlockConfigView";
import { AddBlockLibraryView } from "@/features/editor/components/AddBlockLibraryView";
import {
  V1_CATALOG,
  MODAL_CATEGORIES,
  buildBlockSubtitle,
  detectBlockFromUrl,
  extractYouTubeThumb,
  getCatalogItem,
  looksLikeUrl,
  type BlockCatalogItem,
} from "@/features/editor/data/catalogHelpers";
import type {
  BlockCategory,
  BlockKind,
  BlockMeta,
  EditorBlock,
} from "@/features/editor/types";

export interface AddBlockPayload {
  type: EditorBlock["type"];
  layout?: EditorBlock["layout"];
  kind?: BlockKind;
  category?: BlockCategory;
  title: string;
  subtitle?: string;
  url?: string;
  price?: string;
  thumbnailUrl?: string;
  meta?: BlockMeta;
}

interface AddBlockModalProps {
  initialKind?: BlockKind;
  initialCategory?: BlockCategory;
  onAdd: (payload: AddBlockPayload) => void;
  onClose: () => void;
}

function createInitialDraft(
  item: BlockCatalogItem,
  prefill?: { url?: string; title?: string; thumbnailUrl?: string },
): { core: BlockCoreDraft; meta: BlockMeta } {
  const core: BlockCoreDraft = {
    title: prefill?.title ?? "",
    subtitle: "",
    url: prefill?.url ?? "",
    price: "",
    layout: item.defaultLayout,
    thumbnailUrl: prefill?.thumbnailUrl,
  };
  const meta: BlockMeta = {};

  for (const field of item.fields) {
    if (field.defaultValue !== undefined) {
      if (field.target === "core") {
        if (field.key === "price" && !core.price)
          core.price = String(field.defaultValue);
      } else {
        meta[field.key] = field.defaultValue;
      }
    }
  }

  if (item.kind === "youtube" && core.url && !core.thumbnailUrl) {
    core.thumbnailUrl = extractYouTubeThumb(core.url);
  }

  return { core, meta };
}

export function AddBlockModal({
  initialKind,
  initialCategory = "suggested",
  onAdd,
  onClose,
}: AddBlockModalProps) {
  const initialItem = initialKind
    ? (getCatalogItem(initialKind) ?? null)
    : null;

  const [activeCategory, setActiveCategory] =
    useState<BlockCategory>(initialCategory);
  const [query, setQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<BlockCatalogItem | null>(
    initialItem,
  );
  const [coreDraft, setCoreDraft] = useState<BlockCoreDraft>(() =>
    initialItem
      ? createInitialDraft(initialItem).core
      : { title: "", subtitle: "", url: "", price: "", layout: "classic" },
  );
  const [metaDraft, setMetaDraft] = useState<BlockMeta>(() =>
    initialItem ? createInitialDraft(initialItem).meta : {},
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (selectedItem && !initialItem) {
          setSelectedItem(null);
          setErrors({});
        } else {
          onClose();
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, selectedItem, initialItem]);

  useEffect(() => {
    if (!selectedItem) searchInputRef.current?.focus();
  }, [selectedItem]);

  function openItemConfig(
    item: BlockCatalogItem,
    prefill?: { url?: string; title?: string; thumbnailUrl?: string },
  ) {
    const initial = createInitialDraft(item, prefill);
    setSelectedItem(item);
    setCoreDraft(initial.core);
    setMetaDraft(initial.meta);
    setErrors({});
  }

  const trimmedQuery = query.trim();
  const isUrlQuery = looksLikeUrl(trimmedQuery);
  const urlDetection = useMemo(
    () => (isUrlQuery ? detectBlockFromUrl(trimmedQuery) : null),
    [isUrlQuery, trimmedQuery],
  );

  const visibleItems = useMemo(() => {
    if (trimmedQuery) {
      const q = trimmedQuery.toLowerCase();
      return V1_CATALOG.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.sectionLabel?.toLowerCase().includes(q) ?? false),
      );
    }
    if (activeCategory === "suggested")
      return V1_CATALOG.filter((item) => item.suggested);
    if (activeCategory === "all") return V1_CATALOG;
    return V1_CATALOG.filter((item) => item.category === activeCategory);
  }, [activeCategory, trimmedQuery]);

  const groupedSections = useMemo(() => {
    const groups: { label: string; items: BlockCatalogItem[] }[] = [];
    const seen = new Map<string, number>();

    for (const item of visibleItems) {
      const groupLabel = trimmedQuery
        ? "Search results"
        : activeCategory === "suggested"
          ? "Popular integrations"
          : activeCategory === "all"
            ? (MODAL_CATEGORIES.find((c) => c.id === item.category)?.label ??
              "Blocks")
            : (item.sectionLabel ?? "");

      const existingIdx = seen.get(groupLabel);
      if (existingIdx !== undefined) {
        groups[existingIdx].items.push(item);
      } else {
        seen.set(groupLabel, groups.length);
        groups.push({ label: groupLabel, items: [item] });
      }
    }
    return groups;
  }, [visibleItems, trimmedQuery, activeCategory]);

  function handleSubmitConfig(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedItem) return;

    const nextErrors: Record<string, string> = {};
    for (const field of selectedItem.fields) {
      if (!field.required) continue;
      const val =
        field.target === "core"
          ? coreDraft[field.key as keyof BlockCoreDraft]
          : metaDraft[field.key];
      const strVal = typeof val === "string" ? val.trim() : "";
      if (!strVal) nextErrors[field.key] = `${field.label} is required`;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const cleanTitle = coreDraft.title.trim() || selectedItem.title;
    const cleanUrl = coreDraft.url.trim() || undefined;
    const cleanPrice = coreDraft.price.trim() || undefined;
    const computedSubtitle =
      coreDraft.subtitle.trim() ||
      buildBlockSubtitle(
        selectedItem.kind,
        cleanUrl,
        cleanPrice,
        metaDraft,
        selectedItem.blockType,
      );

    onAdd({
      type: selectedItem.blockType,
      layout:
        selectedItem.blockType === "header" ? "classic" : coreDraft.layout,
      kind: selectedItem.kind,
      category: selectedItem.category,
      title: cleanTitle,
      subtitle: computedSubtitle,
      url: selectedItem.blockType === "header" ? undefined : cleanUrl,
      price:
        selectedItem.blockType === "product_card" ||
        selectedItem.kind === "event"
          ? cleanPrice
          : undefined,
      thumbnailUrl:
        selectedItem.blockType === "header"
          ? undefined
          : coreDraft.thumbnailUrl,
      meta: Object.keys(metaDraft).length > 0 ? metaDraft : undefined,
    });
  }

  const modalNode = (
    <div
      className="studio-darkroom fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-label="Add block to page"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="studio-inspector flex h-[min(660px,92vh)] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border-default bg-surface-card text-text-primary shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-surface-panel/45 px-5 py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            {selectedItem ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedItem(null);
                  setErrors({});
                }}
                aria-label="Back to block library"
                className="inline-flex h-8 items-center gap-1 rounded-xl border border-border-default bg-surface-card px-2.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                <span>Library</span>
              </button>
            ) : (
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-white text-xs font-bold">
                +
              </span>
            )}
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-text-primary">
                {selectedItem
                  ? `Configure ${selectedItem.title}`
                  : "Add to your page"}
              </h2>
              {!selectedItem && (
                <p className="text-[11px] text-text-muted hidden sm:block">
                  Pick a block type or paste any link to auto-detect
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-text-muted hover:bg-surface-panel hover:text-text-primary transition-colors"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {selectedItem ? (
          <AddBlockConfigView
            item={selectedItem}
            coreDraft={coreDraft}
            metaDraft={metaDraft}
            errors={errors}
            onCoreChange={(patch) => {
              setCoreDraft((prev) => ({ ...prev, ...patch }));
              setErrors((prev) => {
                const next = { ...prev };
                for (const k of Object.keys(patch)) delete next[k];
                return next;
              });
            }}
            onMetaChange={(key, value) => {
              setMetaDraft((prev) => ({ ...prev, [key]: value }));
              setErrors((prev) => {
                if (!prev[key]) return prev;
                const next = { ...prev };
                delete next[key];
                return next;
              });
            }}
            onBack={() => {
              setSelectedItem(null);
              setErrors({});
            }}
            onSubmit={handleSubmitConfig}
          />
        ) : (
          <AddBlockLibraryView
            query={query}
            activeCategory={activeCategory}
            searchInputRef={searchInputRef}
            urlDetection={urlDetection}
            groupedSections={groupedSections}
            onQueryChange={setQuery}
            onCategoryChange={setActiveCategory}
            onSelectItem={openItemConfig}
          />
        )}
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalNode, document.body);
}
