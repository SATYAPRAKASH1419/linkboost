'use client';

import { useEffect, useRef, useState } from 'react';
import { PlusIcon } from '@/components/dashboard/shell/DashboardIcons';
import { AddBlockModal, type AddBlockPayload } from '../blocks/AddBlockModal';
import { BlockCard } from '../blocks/BlockCard';
import { SocialIconsBar } from '../blocks/SocialIconsBar';
import type { EditorBlock, BlockFilter, SocialLinkItem, SocialPlatform } from '../types';

interface BlocksTabProps {
  blocks: EditorBlock[];
  socials: SocialLinkItem[];
  filter: BlockFilter;
  showAddBar: boolean;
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
}

const FILTER_PILLS: { id: BlockFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'link', label: 'Links' },
  { id: 'product_card', label: 'Products' },
  { id: 'header', label: 'Headers' },
];

export function BlocksTab({
  blocks,
  socials,
  filter,
  showAddBar,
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
}: BlocksTabProps) {
  const filteredBlocks = blocks.filter((b) =>
    filter === 'all' ? true : b.type === filter,
  );
  const canReorder = filter === 'all';
  const firstEnabledId = blocks.find((b) => b.enabled && b.type !== 'header')?.id;
  const enabledCount = blocks.filter((b) => b.enabled && b.type !== 'header').length;
  const totalClicks = blocks.reduce((sum, b) => sum + b.clicks, 0);

  // ── Refs for layout-midpoint drag & drop ──────────────────────────────────
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const handleRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // ── Pointer drag state ────────────────────────────────────────────────────
  const [dragState, setDragState] = useState<{
    id: string;
    fromIndex: number;
    pointerId: number;
    startY: number;
    translateY: number;
    dropIndex: number;
  } | null>(null);

  // ── Keyboard grab-move-drop state ─────────────────────────────────────────
  const [grabbedId, setGrabbedId] = useState<string | null>(null);
  const [grabOriginIndex, setGrabOriginIndex] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState('');

  function announce(msg: string) {
    setAnnouncement('');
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
            announce(`${movedBlock.title} moved to position ${targetIndex + 1} of ${blocks.length}.`);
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
      if (e.key === 'Escape') {
        e.preventDefault();
        finishDrag(false);
      }
    }

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
      window.removeEventListener('keydown', handleKeyDown);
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

    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (grabbedId === block.id) {
        setGrabbedId(null);
        setGrabOriginIndex(null);
        announce(`${block.title} dropped at position ${index + 1} of ${blocks.length}.`);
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

    if (e.key === 'Escape') {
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

    if (e.key === 'ArrowUp' && index > 0) {
      e.preventDefault();
      onMove(index, -1);
      announce(`${block.title} moved to position ${index} of ${blocks.length}.`);
      requestAnimationFrame(() => {
        itemRefs.current[block.id]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        handleRefs.current[block.id]?.focus({ preventScroll: true });
      });
    } else if (e.key === 'ArrowDown' && index < blocks.length - 1) {
      e.preventDefault();
      onMove(index, 1);
      announce(`${block.title} moved to position ${index + 2} of ${blocks.length}.`);
      requestAnimationFrame(() => {
        itemRefs.current[block.id]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        handleRefs.current[block.id]?.focus({ preventScroll: true });
      });
    }
  }

  function countForFilter(id: BlockFilter) {
    if (id === 'all') return blocks.length;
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

  return (
    <div className={`space-y-4 ${dragState ? 'cursor-grabbing select-none' : ''}`}>
      {/* Screen-reader live region for reorder announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Header + Primary Add CTA */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-base font-semibold text-text-primary tracking-tight">
            Block editor
          </h2>
          <span className="rounded-full bg-surface-panel px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums text-text-muted border border-border-subtle">
            {enabledCount} live · {totalClicks} clicks
          </span>
        </div>

        <button
          type="button"
          onClick={() => (showAddBar ? onCloseAddBar() : onOpenAddBar())}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-ink px-3.5 text-xs font-semibold text-white transition-all hover:bg-ink-soft active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <PlusIcon className={`w-3.5 h-3.5 transition-transform ${showAddBar ? 'rotate-45' : ''}`} />
          <span>{showAddBar ? 'Close' : 'Add block'}</span>
        </button>
      </div>

      {/* Social icons bar */}
      <SocialIconsBar
        socials={socials}
        onToggleSocial={onToggleSocial}
        onUpdateSocialUrl={onUpdateSocialUrl}
      />

      {/* Segmented filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center gap-1 rounded-xl bg-surface-panel p-1 border border-border-subtle"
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
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  active
                    ? 'bg-surface-card text-text-primary shadow-xs'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                <span>{pill.label}</span>
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    active ? 'text-text-secondary' : 'text-text-subtle'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {!canReorder && filteredBlocks.length > 1 && (
          <p className="text-[11px] text-text-muted">
            Switch to <button type="button" onClick={() => onFilterChange('all')} className="font-semibold text-text-primary underline underline-offset-2">All</button> to reorder
          </p>
        )}
      </div>

      {/* Rich Add Block Modal */}
      {showAddBar && (
        <AddBlockModal
          onAdd={onAddBlock}
          onClose={onCloseAddBar}
        />
      )}

      {/* Block List */}
      {filteredBlocks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-default bg-surface-panel/60 p-8 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-surface-card border border-border-subtle text-text-muted">
            <PlusIcon className="w-4 h-4" />
          </div>
          <p className="text-sm font-semibold text-text-primary">
            {blocks.length === 0 ? 'Your page has no blocks yet' : 'No matching blocks'}
          </p>
          <p className="mt-1 text-xs text-text-muted max-w-xs mx-auto">
            {blocks.length === 0
              ? 'Add a link or product card to start building your bio page.'
              : 'Add a new block of this type or switch the filter back to All.'}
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
            {filter !== 'all' && (
              <button
                type="button"
                onClick={() => onFilterChange('all')}
                className="inline-flex h-8 items-center rounded-lg border border-border-default bg-surface-card px-3 text-xs font-medium text-text-secondary hover:text-text-primary"
              >
                Show all ({blocks.length})
              </button>
            )}
          </div>
        </div>
      ) : (
        <div ref={listRef} className="relative space-y-2.5">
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
                  fullIndex={fullIndex}
                  totalCount={blocks.length}
                  isFeatured={block.id === firstEnabledId}
                  canReorder={canReorder}
                  isDragging={isDragging}
                  dragTranslateY={isDragging && dragState ? dragState.translateY : 0}
                  isKeyboardGrabbed={grabbedId === block.id}
                  itemRef={(el) => {
                    itemRefs.current[block.id] = el;
                  }}
                  handleRef={(el) => {
                    handleRefs.current[block.id] = el;
                  }}
                  onPointerDownHandle={(e) => startPointerDrag(e, block.id, fullIndex)}
                  onKeyboardHandleKeyDown={(e) => handleKeyboardReorder(e, block, fullIndex)}
                  onKeyboardHandleBlur={() => {
                    if (grabbedId === block.id) {
                      setGrabbedId(null);
                      setGrabOriginIndex(null);
                    }
                  }}
                  onHoverChange={onHoverBlock}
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
