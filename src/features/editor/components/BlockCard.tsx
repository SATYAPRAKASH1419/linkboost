"use client";

import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { BLOCK_BADGE } from "@/features/editor/data/constants";
import { BLOCK_LAYOUT_OPTIONS } from "@/features/editor/components/BlockViewPicker";
import { BlockKindIcon } from "@/features/editor/components/BlockKindIcon";
import { BlockCardInlineEditor } from "@/features/editor/components/BlockCardInlineEditor";
import {
  getCatalogItem,
  isBlockSetupIncomplete,
} from "@/features/editor/data/catalogHelpers";
import type { EditorBlock } from "@/features/editor/types";

function BlockGlyph({ type }: { type: EditorBlock["type"] }) {
  if (type === "header") {
    return (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 6h16" />
        <path d="M4 12h10" />
      </svg>
    );
  }
  if (type === "product_card") {
    return (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 3h12l3 5-9 13L3 8z" />
      </svg>
    );
  }
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </svg>
  );
}

function GripIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="5.5" cy="3.5" r="1.2" />
      <circle cx="10.5" cy="3.5" r="1.2" />
      <circle cx="5.5" cy="8" r="1.2" />
      <circle cx="10.5" cy="8" r="1.2" />
      <circle cx="5.5" cy="12.5" r="1.2" />
      <circle cx="10.5" cy="12.5" r="1.2" />
    </svg>
  );
}

interface BlockCardProps {
  block: EditorBlock;
  fullIndex: number;
  totalCount: number;
  isFeatured: boolean;
  isSelected?: boolean;
  canReorder: boolean;
  isDragging: boolean;
  dragTranslateY: number;
  isKeyboardGrabbed: boolean;
  itemRef: (el: HTMLDivElement | null) => void;
  handleRef: (el: HTMLButtonElement | null) => void;
  onPointerDownHandle: (e: React.PointerEvent<HTMLButtonElement>) => void;
  onKeyboardHandleKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
  onKeyboardHandleBlur: () => void;
  onHoverChange: (id: string | null) => void;
  onSelect?: (id: string) => void;
  onToggle: (id: string) => void;
  onUpdate: (id: string, patch: Partial<EditorBlock>) => void;
  onDuplicate: (id: string) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (id: string) => void;
}

export function BlockCard({
  block,
  fullIndex,
  totalCount,
  isFeatured,
  isSelected = false,
  canReorder,
  isDragging,
  dragTranslateY,
  isKeyboardGrabbed,
  itemRef,
  handleRef,
  onPointerDownHandle,
  onKeyboardHandleKeyDown,
  onKeyboardHandleBlur,
  onHoverChange,
  onSelect,
  onToggle,
  onUpdate,
  onDuplicate,
  onMove,
  onRemove,
}: BlockCardProps) {
  const [isEditing, setIsEditing] = useState(isSelected);
  const [prevSelected, setPrevSelected] = useState(isSelected);
  if (isSelected !== prevSelected) {
    setPrevSelected(isSelected);
    if (isSelected) {
      setIsEditing(true);
    }
  }
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const meta = BLOCK_BADGE[block.type];
  const catalogItem = getCatalogItem(block.kind);
  const needsSetup = isBlockSetupIncomplete(block);
  const activeLayout = block.layout ?? "classic";
  const isWideLayout =
    block.type !== "header" &&
    (activeLayout === "youtube" || activeLayout === "poster");
  const layoutLabel = BLOCK_LAYOUT_OPTIONS.find(
    (o) => o.id === activeLayout,
  )?.label;

  useEffect(() => {
    if (!menuOpen) return;
    function handleOutsideClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [menuOpen]);

  function openEdit() {
    setConfirmDelete(false);
    setMenuOpen(false);
    if (onSelect) {
      onSelect(block.id);
      return;
    }
    setIsEditing(true);
  }

  return (
    <div
      ref={itemRef}
      onClick={() => {
        if (onSelect && !isDragging) {
          onSelect(block.id);
        }
      }}
      onMouseEnter={() => onHoverChange(block.id)}
      onMouseLeave={() => onHoverChange(null)}
      onFocus={() => onHoverChange(block.id)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          onHoverChange(null);
        }
      }}
      style={
        isDragging
          ? { transform: `translate3d(0, ${dragTranslateY}px, 0)` }
          : undefined
      }
      className={`group relative transition-[border-color,box-shadow,background-color] ${
        onSelect ? "cursor-pointer" : ""
      } ${
        isDragging
          ? "z-30 rounded-xl bg-white dark:bg-zinc-900 border border-rose-500/50 scale-[1.01] shadow-xl pointer-events-none"
          : isKeyboardGrabbed
            ? "z-20 rounded-xl bg-white dark:bg-zinc-900 border border-rose-600 ring-2 ring-rose-500/20 shadow-md"
            : isEditing
              ? "my-2 rounded-2xl border border-stone-200 dark:border-zinc-700 bg-stone-50/70 dark:bg-zinc-900/70 shadow-xs"
              : "bg-transparent hover:bg-stone-50/60 dark:hover:bg-zinc-900/40"
      }`}
    >
      <div
        className={`grid items-center gap-3 px-3 sm:px-3.5 ${
          block.type === "header"
            ? "grid-cols-[24px_minmax(0,1fr)_auto] py-2.5"
            : isWideLayout
              ? "grid-cols-[24px_56px_minmax(0,1fr)_auto] py-3"
              : "grid-cols-[24px_40px_minmax(0,1fr)_auto] py-3"
        }`}
      >
        <div
          className="flex flex-col items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            ref={handleRef}
            type="button"
            disabled={!canReorder}
            aria-label={`Reorder ${block.title}`}
            aria-pressed={isKeyboardGrabbed}
            title={
              canReorder
                ? "Drag to reorder, or press Space then Arrow keys"
                : "Switch filter to All to reorder"
            }
            onPointerDown={canReorder ? onPointerDownHandle : undefined}
            onKeyDown={canReorder ? onKeyboardHandleKeyDown : undefined}
            onBlur={onKeyboardHandleBlur}
            className={`flex h-8 w-6 items-center justify-center rounded-lg transition-colors [-webkit-user-select:none] select-none touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              !canReorder
                ? "cursor-not-allowed text-text-subtle/35"
                : isKeyboardGrabbed
                  ? "bg-ink text-white cursor-grabbing"
                  : "cursor-grab text-text-subtle hover:bg-surface-panel hover:text-text-primary active:cursor-grabbing"
            }`}
          >
            <GripIcon />
          </button>
        </div>

        {block.type !== "header" && (
          <div
            className={`flex items-center justify-center overflow-hidden rounded-lg transition-opacity ${
              isWideLayout ? "h-9 w-14" : "h-10 w-10"
            } ${block.thumbnailUrl ? "bg-surface-panel" : meta.tileClass} ${
              block.enabled ? "opacity-100" : "opacity-45"
            }`}
          >
            {block.thumbnailUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={block.thumbnailUrl}
                alt={block.title}
                className="h-full w-full object-cover outline-1 -outline-offset-1 outline-black/10"
              />
            ) : block.kind ? (
              <BlockKindIcon kind={block.kind} size="sm" />
            ) : (
              <BlockGlyph type={block.type} />
            )}
          </div>
        )}

        <div
          className={`min-w-0 transition-opacity ${block.enabled ? "opacity-100" : "opacity-60"}`}
        >
          {block.type === "header" ? (
            <div className="flex items-center gap-2 min-w-0">
              <span className="shrink-0 rounded-md bg-surface-subtle px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                Section
              </span>
              <p className="truncate text-xs font-semibold uppercase tracking-wider text-text-primary group-hover:text-rose-600 transition-colors">
                {block.title}
              </p>
              {!block.enabled && (
                <span className="shrink-0 rounded-full bg-surface-card px-2 py-0.5 text-[10px] font-medium text-text-muted border border-border-subtle">
                  Hidden
                </span>
              )}
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <p className="truncate text-sm font-semibold text-text-primary group-hover:text-rose-600 transition-colors">
                  {block.title}
                </p>
                {isFeatured && (
                  <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-blush px-2 py-0.5 text-[10px] font-semibold text-brand">
                    Featured
                  </span>
                )}
                {!block.enabled && (
                  <span className="shrink-0 rounded-full bg-surface-panel px-2 py-0.5 text-[10px] font-medium text-text-muted border border-border-subtle">
                    Hidden
                  </span>
                )}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-1.5 min-w-0">
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${meta.badgeClass}`}
                >
                  {catalogItem?.title ?? meta.label}
                </span>
                {needsSetup && (
                  <button
                    type="button"
                    onClick={openEdit}
                    className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 border border-amber-200 hover:bg-amber-100"
                  >
                    <span>Setup</span>
                  </button>
                )}
                {activeLayout !== "classic" && layoutLabel && (
                  <span className="rounded-md bg-surface-panel px-1.5 py-0.5 text-[10px] font-medium text-text-secondary border border-border-subtle">
                    {layoutLabel}
                  </span>
                )}
                <span className="truncate text-xs text-text-muted">
                  {block.subtitle}
                </span>
              </div>
            </>
          )}
        </div>

        <div
          className="flex items-center gap-1.5 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {block.type !== "header" && (
            <div className="hidden sm:block text-right pr-1.5">
              <p className="font-mono text-xs font-semibold tabular-nums text-text-primary leading-tight">
                {block.clicks}
              </p>
              <p className="text-[10px] text-text-muted leading-tight">
                clicks
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => (isEditing ? setIsEditing(false) : openEdit())}
            aria-expanded={isEditing}
            aria-label={`Edit ${block.title}`}
            title="Edit block"
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              isEditing
                ? "bg-ink text-white"
                : "text-text-muted hover:bg-surface-panel hover:text-text-primary"
            }`}
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </button>

          <button
            type="button"
            aria-pressed={block.enabled}
            aria-label={
              block.enabled ? `Hide ${block.title}` : `Show ${block.title}`
            }
            title={block.enabled ? "Hide block" : "Show block"}
            onClick={() => onToggle(block.id)}
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              block.enabled
                ? "text-text-secondary hover:bg-surface-panel hover:text-text-primary"
                : "text-text-subtle hover:bg-surface-panel hover:text-text-primary"
            }`}
          >
            {block.enabled ? (
              <Eye className="w-4 h-4" />
            ) : (
              <EyeOff className="w-4 h-4" />
            )}
          </button>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setConfirmDelete(false);
                setMenuOpen((p) => !p);
              }}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label={`More actions for ${block.title}`}
              title="More actions"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-panel hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="12" cy="5" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="12" cy="19" r="1.5" />
              </svg>
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-9 z-40 w-40 rounded-xl border border-border-default bg-surface-card p-1 shadow-lg"
              >
                {canReorder && (
                  <>
                    <button
                      type="button"
                      role="menuitem"
                      disabled={fullIndex === 0}
                      onClick={() => {
                        onMove(fullIndex, -1);
                        setMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-text-primary hover:bg-surface-panel disabled:opacity-35 disabled:pointer-events-none"
                    >
                      Move up
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      disabled={fullIndex === totalCount - 1}
                      onClick={() => {
                        onMove(fullIndex, 1);
                        setMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-text-primary hover:bg-surface-panel disabled:opacity-35 disabled:pointer-events-none"
                    >
                      Move down
                    </button>
                  </>
                )}
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onDuplicate(block.id);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-text-primary hover:bg-surface-panel"
                >
                  Duplicate
                </button>
                <div className="my-1 h-px bg-border-subtle" role="separator" />
                {confirmDelete ? (
                  <div className="flex items-center justify-between gap-1 rounded-lg bg-blush px-2 py-1">
                    <button
                      type="button"
                      onClick={() => {
                        onRemove(block.id);
                        setMenuOpen(false);
                      }}
                      className="rounded px-1.5 py-0.5 text-[11px] font-semibold text-brand hover:bg-brand hover:text-white transition-colors"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="rounded px-1.5 py-0.5 text-[11px] font-medium text-text-secondary hover:text-text-primary"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setConfirmDelete(true)}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  >
                    Delete
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {isKeyboardGrabbed && (
        <div
          aria-hidden="true"
          className="border-t border-border-subtle bg-surface-panel/80 px-4 py-1.5 text-[11px] font-medium text-text-secondary rounded-b-2xl"
        >
          Use Arrow Up / Down to move Ã‚Â· Space or Enter to drop Ã‚Â· Esc to
          cancel
        </div>
      )}

      {isEditing && (
        <BlockCardInlineEditor
          key={block.id}
          block={block}
          onSave={(patch) => {
            onUpdate(block.id, patch);
            setIsEditing(false);
          }}
          onCancel={() => setIsEditing(false)}
        />
      )}
    </div>
  );
}
