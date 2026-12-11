"use client";

import { BlockKindIcon } from "@/features/editor/components/BlockKindIcon";
import {
  BlockFieldsForm,
  type BlockCoreDraft,
} from "@/features/editor/components/BlockFieldsForm";
import {
  buildBlockSubtitle,
  type BlockCatalogItem,
} from "@/features/editor/data/catalogHelpers";
import type { BlockMeta } from "@/features/editor/types";

interface AddBlockConfigViewProps {
  item: BlockCatalogItem;
  coreDraft: BlockCoreDraft;
  metaDraft: BlockMeta;
  errors: Record<string, string>;
  onCoreChange: (patch: Partial<BlockCoreDraft>) => void;
  onMetaChange: (key: string, value: string | boolean | string[]) => void;
  onBack: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function AddBlockConfigView({
  item,
  coreDraft,
  metaDraft,
  errors,
  onCoreChange,
  onMetaChange,
  onBack,
  onSubmit,
}: AddBlockConfigViewProps) {
  const livePreviewTitle =
    coreDraft.title.trim() || item.title || "Block title";
  const livePreviewSubtitle =
    coreDraft.subtitle.trim() ||
    buildBlockSubtitle(
      item.kind,
      coreDraft.url.trim() || undefined,
      coreDraft.price.trim() || undefined,
      metaDraft,
      item.blockType,
    );

  return (
    <form onSubmit={onSubmit} className="flex flex-1 flex-col min-h-0">
      <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
        {/* Live Mini Card Preview */}
        <div className="rounded-2xl border border-border-subtle bg-surface-panel/75 p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">
              Live block preview
            </span>
            <span className="rounded-full bg-surface-card border border-border-subtle px-2 py-0.5 text-[10px] font-medium text-text-secondary">
              {item.title}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-border-default bg-surface-card px-3.5 py-2.5 shadow-xs">
            <div className="flex items-center gap-3 min-w-0">
              {coreDraft.thumbnailUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coreDraft.thumbnailUrl}
                  alt=""
                  className="h-9 w-9 shrink-0 rounded-lg object-cover outline-1 -outline-offset-1 outline-black/10"
                />
              ) : (
                <BlockKindIcon kind={item.kind} size="sm" />
              )}
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-text-primary">
                  {livePreviewTitle}
                </p>
                <p className="truncate text-[11px] text-text-muted">
                  {livePreviewSubtitle}
                </p>
              </div>
            </div>
            {coreDraft.price.trim() && (
              <span className="shrink-0 rounded-full bg-ink px-2.5 py-0.5 text-[10px] font-bold text-white">
                {coreDraft.price.trim()}
              </span>
            )}
          </div>
        </div>

        <BlockFieldsForm
          item={item}
          core={coreDraft}
          meta={metaDraft}
          errors={errors}
          onCoreChange={onCoreChange}
          onMetaChange={onMetaChange}
        />
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border-subtle bg-surface-panel/45 px-5 sm:px-6 py-3.5">
        <button
          type="button"
          onClick={onBack}
          className="h-9 rounded-xl border border-border-default bg-surface-card px-4 text-xs font-medium text-text-secondary hover:text-text-primary"
        >
          Back
        </button>
        <button
          type="submit"
          className="h-9 rounded-xl bg-ink px-5 text-xs font-semibold text-white hover:bg-ink-soft transition-all active:scale-[0.99]"
        >
          Add to page
        </button>
      </div>
    </form>
  );
}
