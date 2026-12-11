"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, GripVertical } from "lucide-react";
import type { SocialLinkItem, SocialPlatform } from "@/features/editor/types";

interface SocialIconsBarProps {
  socials: SocialLinkItem[];
  onToggleSocial: (id: SocialPlatform) => void;
  onUpdateSocialUrl: (id: SocialPlatform, url: string) => void;
  onReorderSocial?: (fromIndex: number, toIndex: number) => void;
}

function SocialGlyph({ id }: { id: SocialPlatform }) {
  if (id === "instagram") {
    return (
      <svg
        className="w-3.5 h-3.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    );
  }
  if (id === "youtube") {
    return (
      <svg
        className="w-3.5 h-3.5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M9 7l8 5-8 5z" />
      </svg>
    );
  }
  if (id === "x") {
    return (
      <svg
        className="w-3 h-3"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 4l16 16M20 4L4 20" />
      </svg>
    );
  }
  return (
    <svg
      className="w-3.5 h-3.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

export function SocialIconsBar({
  socials,
  onToggleSocial,
  onUpdateSocialUrl,
  onReorderSocial,
}: SocialIconsBarProps) {
  const [editingId, setEditingId] = useState<SocialPlatform | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const editingIndex = socials.findIndex((s) => s.id === editingId);
  const editingItem = editingIndex >= 0 ? socials[editingIndex] : undefined;

  return (
    <div className="pb-4 border-b border-stone-200/80 dark:border-zinc-800 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-stone-700 dark:text-zinc-300">
          Social channels
        </p>
        {onReorderSocial && (
          <span className="text-[10.5px] text-stone-400 dark:text-zinc-500">
            Drag to reorder
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {socials.map((item, idx) => {
          const isEditing = editingId === item.id;
          const isDragOver =
            dragOverIndex === idx && dragIndex !== null && dragIndex !== idx;
          return (
            <button
              key={item.id}
              type="button"
              draggable={Boolean(onReorderSocial)}
              onDragStart={(e) => {
                if (!onReorderSocial) return;
                setDragIndex(idx);
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", item.id);
              }}
              onDragOver={(e) => {
                if (!onReorderSocial || dragIndex === null) return;
                e.preventDefault();
                e.dataTransfer.dropEffect = "move";
                if (dragOverIndex !== idx) setDragOverIndex(idx);
              }}
              onDrop={(e) => {
                if (!onReorderSocial || dragIndex === null) return;
                e.preventDefault();
                onReorderSocial(dragIndex, idx);
                setDragIndex(null);
                setDragOverIndex(null);
              }}
              onDragEnd={() => {
                setDragIndex(null);
                setDragOverIndex(null);
              }}
              onClick={() => setEditingId(isEditing ? null : item.id)}
              aria-expanded={isEditing}
              aria-label={`${item.label} social link`}
              title={
                onReorderSocial
                  ? `${item.label} Â· Drag to reorder`
                  : item.label
              }
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                item.enabled
                  ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
                  : "bg-stone-100 dark:bg-zinc-900 text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
              } ${isEditing ? "ring-2 ring-rose-600 ring-offset-1 ring-offset-transparent" : ""} ${
                isDragOver ? "ring-2 ring-rose-500 scale-[1.03]" : ""
              } ${dragIndex === idx ? "opacity-50" : ""}`}
            >
              {onReorderSocial && (
                <GripVertical className="w-3 h-3 opacity-45 cursor-grab active:cursor-grabbing shrink-0 -ml-0.5" />
              )}
              <SocialGlyph id={item.id} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {editingItem && (
        <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-2">
          <input
            type="url"
            value={editingItem.url}
            onChange={(e) => onUpdateSocialUrl(editingItem.id, e.target.value)}
            placeholder={`https://${editingItem.id === "website" ? "yoursite.com" : `${editingItem.id}.com/username`}`}
            aria-label={`${editingItem.label} URL`}
            className="h-8 min-w-[180px] flex-1 rounded-lg border border-border-default bg-surface-card px-2.5 text-xs text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
          />
          <button
            type="button"
            role="switch"
            aria-checked={editingItem.enabled}
            aria-label={`Show ${editingItem.label} icon`}
            onClick={() => onToggleSocial(editingItem.id)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
              editingItem.enabled
                ? "border-ink bg-ink text-white"
                : "border-border-default bg-surface-card text-text-muted hover:text-text-primary"
            }`}
          >
            <span>{editingItem.enabled ? "Visible" : "Hidden"}</span>
          </button>
          {onReorderSocial && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={editingIndex <= 0}
                onClick={() => onReorderSocial(editingIndex, editingIndex - 1)}
                title="Move left"
                aria-label={`Move ${editingItem.label} left`}
                className="h-8 w-7 flex items-center justify-center rounded-lg border border-border-default bg-surface-card text-text-secondary hover:text-text-primary disabled:opacity-30 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={editingIndex >= socials.length - 1}
                onClick={() => onReorderSocial(editingIndex, editingIndex + 1)}
                title="Move right"
                aria-label={`Move ${editingItem.label} right`}
                className="h-8 w-7 flex items-center justify-center rounded-lg border border-border-default bg-surface-card text-text-secondary hover:text-text-primary disabled:opacity-30 cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => setEditingId(null)}
            className="h-8 rounded-lg px-2 text-xs font-medium text-text-muted hover:text-text-primary"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}
