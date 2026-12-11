"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUp, Copy, Trash2 } from "lucide-react";
import { PlusIcon } from "@/components/common/DashboardIcons";
import {
  AddBlockModal,
  type AddBlockPayload,
} from "@/features/editor/components/AddBlockModal";
import { BlockCard } from "@/features/editor/components/BlockCard";
import { BlockCardInlineEditor } from "@/features/editor/components/BlockCardInlineEditor";
import { SocialIconsBar } from "@/features/editor/components/SocialIconsBar";
import type {
  EditorBlock,
  BlockFilter,
  SocialLinkItem,
  SocialPlatform,
} from "@/features/editor/types";

interface BlocksTabProps {
  blocks: EditorBlock[];
  socials: SocialLinkItem[];
  filter: BlockFilter;
  showAddBar: boolean;
  selectedBlockId?: string | null;
  onSelectBlock?: (id: string | null) => void;
  onFilterChange: (f: BlockFilter) => void;
  onOpenAddBar: () => void;
  onCloseAddBar: () => void;
  onAddBlock: (input: AddBlockPayload) => void;
  onUpdateBlock: (id: string, patch: Partial<EditorBlock>) => void;
  onDuplicateBlock: (id: string) => void;
  onToggle: (id: string) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onRemove: (id: string) => void;
  onHoverBlock: (id: string | null) => void;
  onToggleSocial: (id: SocialPlatform) => void;
  onUpdateSocialUrl: (id: SocialPlatform, url: string) => void;
  onReorderSocial?: (fromIndex: number, toIndex: number) => void;
}

const FILTER_PILLS: { id: BlockFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "link", label: "Links" },
  { id: "product_card", label: "Products" },
  { id: "header", label: "Headers" },
];

export function BlocksTab({
  blocks,
  socials,
  filter,
  showAddBar,
  selectedBlockId,
  onSelectBlock,
  onFilterChange,
  onOpenAddBar,
  onCloseAddBar,
  onAddBlock,
  onUpdateBlock,
  onDuplicateBlock,
  onToggle,
  onMove,
  onReorder,
  onRemove,
  onHoverBlock,
  onToggleSocial,
  onUpdateSocialUrl,
  onReorderSocial,
}: BlocksTabProps) {
  const filteredBlocks = blocks.filter((b) =>
    filter === "all" ? true : b.type === filter,
  );
  const canReorder = filter === "all";
  const firstEnabledId = blocks.find(
    (b) => b.enabled && b.type !== "header",
  )?.id;
  const enabledCount = blocks.filter(
    (b) => b.enabled && b.type !== "header",
  ).length;
  const totalClicks = blocks.reduce((sum, b) => sum + b.clicks, 0);

  // Ã¢â€â‚¬Ã¢â€â‚¬ Refs for layout-midpoint drag & drop Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const handleRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Ã¢â€â‚¬Ã¢â€â‚¬ Pointer drag state Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
  const [dragState, setDragState] = useState<{
    id: string;
    fromIndex: number;
    pointerId: number;
    startY: number;
    translateY: number;
    dropIndex: number;
  } | null>(null);

  // Ã¢â€â‚¬Ã¢â€â‚¬ Keyboard grab-move-drop state Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
  const [grabbedId, setGrabbedId] = useState<string | null>(null);
  const [grabOriginIndex, setGrabOriginIndex] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");

  function announce(msg: string) {
    setAnnouncement("");
    requestAnimationFrame(() => setAnnouncement(msg));
  }

  function computeDropIndex(clientY: number): number {
    const container = listRef.current;
    if (!container) return 0;
    const containerRect = container.getBoundingClientRect();
    const pointerOffset = clientY - containerRect.top + container.scrollTop;

    for (let i = 0; i < blocks.length; i++) {
      const el = itemRefs.current[blocks[i].id];
      if (!el) continue;
      const midpoint = el.offsetTop + el.offsetHeight / 2;
      if (pointerOffset < midpoint) {
        return i;
      }
    }
    return blocks.length;
  }

  useEffect(() => {
    if (!selectedBlockId) return;
    const el = itemRefs.current[selectedBlockId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selectedBlockId]);

  useEffect(() => {
    if (!dragState) return;

    function handlePointerMove(e: PointerEvent) {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const translateY = e.clientY - dragState.startY;
      const dropIndex = computeDropIndex(e.clientY);
      setDragState((prev) =>
        prev ? { ...prev, translateY, dropIndex } : null,
      );
    }

    function finishDrag(commit: boolean, e?: PointerEvent) {
      if (e && dragState && e.pointerId !== dragState.pointerId) return;
      if (commit && dragState) {
        const { fromIndex, dropIndex, id } = dragState;
        const targetIndex = dropIndex > fromIndex ? dropIndex - 1 : dropIndex;
        if (targetIndex !== fromIndex) {
          const movedBlock = blocks[fromIndex];
          onReorder(fromIndex, targetIndex);
          if (movedBlock) {
            announce(
              `${movedBlock.title} moved to position ${targetIndex + 1} of ${blocks.length}.`,
            );
          }
          requestAnimationFrame(() => {
            handleRefs.current[id]?.focus({ preventScroll: true });
          });
        }
      } else if (!commit && dragState) {
        const cancelledBlock = blocks[dragState.fromIndex];
        if (cancelledBlock) {
          announce(`Reorder cancelled for ${cancelledBlock.title}.`);
        }
      }
      setDragState(null);
    }

    function handlePointerUp(e: PointerEvent) {
      finishDrag(true, e);
    }

    function handlePointerCancel(e: PointerEvent) {
      finishDrag(false, e);
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        finishDrag(false);
      }
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerCancel);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerCancel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  function startPointerDrag(
    e: React.PointerEvent<HTMLButtonElement>,
    id: string,
    fromIndex: number,
  ) {
    if (e.button !== 0 || !canReorder) return;
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
    setGrabbedId(null);
    setDragState({
      id,
      fromIndex,
      pointerId: e.pointerId,
      startY: e.clientY,
      translateY: 0,
      dropIndex: fromIndex,
    });
  }

  function handleKeyboardReorder(
    e: React.KeyboardEvent<HTMLButtonElement>,
    block: EditorBlock,
    index: number,
  ) {
    if (!canReorder) return;

    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (grabbedId === block.id) {
        setGrabbedId(null);
        setGrabOriginIndex(null);
        announce(
          `${block.title} dropped at position ${index + 1} of ${blocks.length}.`,
        );
      } else {
        setGrabbedId(block.id);
        setGrabOriginIndex(index);
        announce(
          `Grabbed ${block.title}, position ${index + 1} of ${blocks.length}. Use Arrow Up or Arrow Down to move, Space or Enter to drop, Escape to cancel.`,
        );
      }
      return;
    }

    if (grabbedId !== block.id) return;

    if (e.key === "Escape") {
      e.preventDefault();
      if (grabOriginIndex !== null && grabOriginIndex !== index) {
        onReorder(index, grabOriginIndex);
      }
      setGrabbedId(null);
      setGrabOriginIndex(null);
      announce(`Reorder cancelled. ${block.title} restored.`);
      requestAnimationFrame(() => {
        handleRefs.current[block.id]?.focus({ preventScroll: true });
      });
      return;
    }

    if (e.key === "ArrowUp" && index > 0) {
      e.preventDefault();
      onMove(index, -1);
      announce(
        `${block.title} moved to position ${index} of ${blocks.length}.`,
      );
      requestAnimationFrame(() => {
        itemRefs.current[block.id]?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
        });
        handleRefs.current[block.id]?.focus({ preventScroll: true });
      });
    } else if (e.key === "ArrowDown" && index < blocks.length - 1) {
      e.preventDefault();
      onMove(index, 1);
      announce(
        `${block.title} moved to position ${index + 2} of ${blocks.length}.`,
      );
      requestAnimationFrame(() => {
        itemRefs.current[block.id]?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
        });
        handleRefs.current[block.id]?.focus({ preventScroll: true });
      });
    }
  }

  function countForFilter(id: BlockFilter) {
    if (id === "all") return blocks.length;
    return blocks.filter((b) => b.type === id).length;
  }

  // Show drop marker only when dropping in a new slot
  const showDropMarkerAt = (slotIndex: number) => {
    if (!dragState) return false;
    if (
      dragState.dropIndex === dragState.fromIndex ||
      dragState.dropIndex === dragState.fromIndex + 1
    ) {
      return false;
    }
    return dragState.dropIndex === slotIndex;
  };

  const selectedBlock = selectedBlockId
    ? (blocks.find((b) => b.id === selectedBlockId) ?? null)
    : null;

  if (selectedBlock) {
    const idx = blocks.findIndex((b) => b.id === selectedBlock.id);
    const typeLabel =
      selectedBlock.type === "product_card"
        ? "Product"
        : selectedBlock.type === "header"
          ? "Header"
          : "Link";

    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-stone-200/80 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => onSelectBlock?.(null)}
            className="flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-zinc-300 hover:text-stone-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All blocks</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onMove(idx, -1)}
              disabled={idx <= 0}
              title="Move up"
              aria-label="Move block up"
              className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 dark:hover:bg-zinc-800 dark:hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onMove(idx, 1)}
              disabled={idx >= blocks.length - 1}
              title="Move down"
              aria-label="Move block down"
              className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 dark:hover:bg-zinc-800 dark:hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDuplicateBlock(selectedBlock.id)}
              title="Duplicate block"
              aria-label="Duplicate block"
              className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 dark:hover:bg-zinc-800 dark:hover:text-white cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                onRemove(selectedBlock.id);
                onSelectBlock?.(null);
              }}
              title="Delete block"
              aria-label="Delete block"
              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <p className="text-xs text-stone-500 dark:text-zinc-400">
            Editing {typeLabel} Ã‚Â·{" "}
            <span className="font-mono-tabular">
              {selectedBlock.clicks} clicks
            </span>
          </p>
          <h3 className="font-display text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5 truncate">
            {selectedBlock.title || "Untitled block"}
          </h3>
        </div>

        <BlockCardInlineEditor
          key={selectedBlock.id}
          block={selectedBlock}
          onSave={(patch) => {
            onUpdateBlock(selectedBlock.id, patch);
            onSelectBlock?.(null);
          }}
          onCancel={() => onSelectBlock?.(null)}
        />

        <div className="pt-3 border-t border-stone-200/70 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-stone-800 dark:text-zinc-200">
              Visible on live page
            </p>
            <p className="text-[11px] text-stone-500 dark:text-zinc-400">
              Hide without deleting content
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={selectedBlock.enabled}
            aria-label={`Show ${selectedBlock.title} on page`}
            onClick={() => onToggle(selectedBlock.id)}
            className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
              selectedBlock.enabled
                ? "bg-stone-900 dark:bg-rose-600"
                : "bg-stone-300 dark:bg-zinc-700"
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                selectedBlock.enabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`space-y-4 ${dragState ? "cursor-grabbing select-none" : ""}`}
    >
      {/* Screen-reader live region for reorder announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Header + Primary Add CTA */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Blocks
          </h2>
          <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5 font-mono-tabular">
            {enabledCount} live Ã‚Â· {totalClicks} clicks
          </p>
        </div>

        <button
          type="button"
          onClick={() => (showAddBar ? onCloseAddBar() : onOpenAddBar())}
          className="px-3.5 py-2 rounded-xl bg-[#161514] dark:bg-white text-white dark:text-[#161514] text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          <PlusIcon
            className={`w-3.5 h-3.5 transition-transform ${showAddBar ? "rotate-45" : ""}`}
          />
          <span>{showAddBar ? "Close" : "Add block"}</span>
        </button>
      </div>

      {/* Social icons bar */}
      <SocialIconsBar
        socials={socials}
        onToggleSocial={onToggleSocial}
        onUpdateSocialUrl={onUpdateSocialUrl}
        onReorderSocial={onReorderSocial}
      />

      {/* Segmented filter bar */}
      <div className="space-y-1.5">
        <div
          className="flex items-center gap-1 p-1 rounded-xl bg-stone-100 dark:bg-zinc-900"
          role="tablist"
          aria-label="Filter blocks by type"
        >
          {FILTER_PILLS.map((pill) => {
            const count = countForFilter(pill.id);
            const active = filter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFilterChange(pill.id)}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "bg-white dark:bg-zinc-800 text-stone-900 dark:text-white shadow-xs"
                    : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
                }`}
              >
                {pill.id === "all" ? `All (${count})` : pill.label}
              </button>
            );
          })}
        </div>

        {!canReorder && filteredBlocks.length > 1 && (
          <p className="text-[11px] text-stone-500 dark:text-zinc-400">
            Switch to{" "}
            <button
              type="button"
              onClick={() => onFilterChange("all")}
              className="font-semibold text-stone-900 dark:text-white underline underline-offset-2 cursor-pointer"
            >
              All
            </button>{" "}
            to reorder
          </p>
        )}
      </div>

      {/* Rich Add Block Modal */}
      {showAddBar && (
        <AddBlockModal onAdd={onAddBlock} onClose={onCloseAddBar} />
      )}

      {/* Block List */}
      {filteredBlocks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-default bg-surface-panel/60 p-8 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-surface-card border border-border-subtle text-text-muted">
            <PlusIcon className="w-4 h-4" />
          </div>
          <p className="text-sm font-semibold text-text-primary">
            {blocks.length === 0
              ? "Your page has no blocks yet"
              : "No matching blocks"}
          </p>
          <p className="mt-1 text-xs text-text-muted max-w-xs mx-auto">
            {blocks.length === 0
              ? "Add a link or product card to start building your bio page."
              : "Add a new block of this type or switch the filter back to All."}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={onOpenAddBar}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-ink px-3 text-xs font-semibold text-white hover:bg-ink-soft"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span>Add block</span>
            </button>
            {filter !== "all" && (
              <button
                type="button"
                onClick={() => onFilterChange("all")}
                className="inline-flex h-8 items-center rounded-lg border border-border-default bg-surface-card px-3 text-xs font-medium text-text-secondary hover:text-text-primary"
              >
                Show all ({blocks.length})
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          ref={listRef}
          className="relative divide-y divide-stone-200/70 dark:divide-zinc-800/80"
        >
          {filteredBlocks.map((block, visibleIdx) => {
            const fullIndex = blocks.findIndex((b) => b.id === block.id);
            const isDragging = dragState?.id === block.id;

            return (
              <div key={block.id} className="relative">
                {canReorder && showDropMarkerAt(fullIndex) && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1.5 inset-x-1 z-20 flex items-center"
                  >
                    <span className="h-2 w-2 rounded-full bg-brand ring-2 ring-surface-card" />
                    <span className="h-0.5 flex-1 bg-brand rounded-full" />
                  </div>
                )}

                <BlockCard
                  block={block}
                  isSelected={selectedBlockId === block.id}
                  fullIndex={fullIndex}
                  totalCount={blocks.length}
                  isFeatured={block.id === firstEnabledId}
                  canReorder={canReorder}
                  isDragging={isDragging}
                  dragTranslateY={
                    isDragging && dragState ? dragState.translateY : 0
                  }
                  isKeyboardGrabbed={grabbedId === block.id}
                  itemRef={(el) => {
                    itemRefs.current[block.id] = el;
                  }}
                  handleRef={(el) => {
                    handleRefs.current[block.id] = el;
                  }}
                  onPointerDownHandle={(e) =>
                    startPointerDrag(e, block.id, fullIndex)
                  }
                  onKeyboardHandleKeyDown={(e) =>
                    handleKeyboardReorder(e, block, fullIndex)
                  }
                  onKeyboardHandleBlur={() => {
                    if (grabbedId === block.id) {
                      setGrabbedId(null);
                      setGrabOriginIndex(null);
                    }
                  }}
                  onHoverChange={onHoverBlock}
                  onSelect={(id) => onSelectBlock?.(id)}
                  onToggle={onToggle}
                  onUpdate={onUpdateBlock}
                  onDuplicate={onDuplicateBlock}
                  onMove={onMove}
                  onRemove={onRemove}
                />

                {canReorder &&
                  visibleIdx === filteredBlocks.length - 1 &&
                  showDropMarkerAt(blocks.length) && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1.5 inset-x-1 z-20 flex items-center"
                    >
                      <span className="h-2 w-2 rounded-full bg-brand ring-2 ring-surface-card" />
                      <span className="h-0.5 flex-1 bg-brand rounded-full" />
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
