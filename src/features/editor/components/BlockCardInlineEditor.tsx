"use client";

import { useRef, useState } from "react";
import { BlockViewPicker } from "@/features/editor/components/BlockViewPicker";
import { BlockFieldsForm } from "@/features/editor/components/BlockFieldsForm";
import {
  buildBlockSubtitle,
  getCatalogItem,
} from "@/features/editor/data/catalogHelpers";
import type {
  BlockLayout,
  BlockMeta,
  EditorBlock,
} from "@/features/editor/types";

function BlockGlyphFallback({ type }: { type: EditorBlock["type"] }) {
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

interface BlockCardInlineEditorProps {
  block: EditorBlock;
  onSave: (patch: Partial<EditorBlock>) => void;
  onCancel: () => void;
}

export function BlockCardInlineEditor({
  block,
  onSave,
  onCancel,
}: BlockCardInlineEditorProps) {
  const [draftTitle, setDraftTitle] = useState(block.title);
  const [draftSubtitle, setDraftSubtitle] = useState(block.subtitle);
  const [draftUrl, setDraftUrl] = useState(block.url ?? "");
  const [draftPrice, setDraftPrice] = useState(block.price ?? "");
  const [draftLayout, setDraftLayout] = useState<BlockLayout>(
    block.layout ?? "classic",
  );
  const [draftThumbnail, setDraftThumbnail] = useState<string | undefined>(
    block.thumbnailUrl,
  );
  const [draftMeta, setDraftMeta] = useState<BlockMeta>(block.meta ?? {});
  const [showUrlPaste, setShowUrlPaste] = useState(false);
  const thumbInputRef = useRef<HTMLInputElement>(null);

  const catalogItem = getCatalogItem(block.kind);

  function handleThumbChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraftThumbnail(reader.result);
        setShowUrlPaste(false);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function saveEdit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedTitle = draftTitle.trim();
    if (!trimmedTitle) return;
    const cleanUrl =
      block.type === "header" ? undefined : draftUrl.trim() || undefined;
    const cleanPrice =
      block.type === "product_card" || block.kind === "event"
        ? draftPrice.trim() || undefined
        : block.price;
    const computedSubtitle =
      draftSubtitle.trim() ||
      (block.kind
        ? buildBlockSubtitle(
            block.kind,
            cleanUrl,
            cleanPrice,
            draftMeta,
            block.type,
          )
        : block.subtitle);

    onSave({
      title: trimmedTitle,
      subtitle: computedSubtitle,
      url: cleanUrl,
      price: cleanPrice,
      layout: block.type === "header" ? "classic" : draftLayout,
      thumbnailUrl: block.type === "header" ? undefined : draftThumbnail,
      meta: Object.keys(draftMeta).length > 0 ? draftMeta : undefined,
    });
  }

  return (
    <form
      onSubmit={saveEdit}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onCancel();
        }
      }}
      className="border-t border-border-subtle bg-surface-panel/50 px-4 py-3.5 rounded-b-2xl space-y-3.5"
    >
      {catalogItem ? (
        <BlockFieldsForm
          compact
          item={catalogItem}
          core={{
            title: draftTitle,
            subtitle: draftSubtitle,
            url: draftUrl,
            price: draftPrice,
            layout: draftLayout,
            thumbnailUrl: draftThumbnail,
          }}
          meta={draftMeta}
          onCoreChange={(patch) => {
            if (patch.title !== undefined) setDraftTitle(patch.title);
            if (patch.subtitle !== undefined) setDraftSubtitle(patch.subtitle);
            if (patch.url !== undefined) setDraftUrl(patch.url);
            if (patch.price !== undefined) setDraftPrice(patch.price);
            if (patch.layout !== undefined) setDraftLayout(patch.layout);
            if ("thumbnailUrl" in patch) setDraftThumbnail(patch.thumbnailUrl);
          }}
          onMetaChange={(key, value) =>
            setDraftMeta((prev) => ({ ...prev, [key]: value }))
          }
        />
      ) : (
        <>
          {block.type !== "header" && (
            <BlockViewPicker
              value={draftLayout}
              onChange={setDraftLayout}
              compact
            />
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className={block.type === "header" ? "sm:col-span-2" : ""}>
              <label
                htmlFor={`edit-title-${block.id}`}
                className="mb-1 block text-[11px] font-medium text-text-secondary"
              >
                {block.type === "header" ? "Section label" : "Title"}
              </label>
              <input
                id={`edit-title-${block.id}`}
                type="text"
                required
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                className="h-9 w-full rounded-lg border border-border-default bg-surface-card px-2.5 text-sm text-text-primary focus:border-ink focus:outline-none"
              />
            </div>

            {block.type !== "header" && (
              <>
                <div>
                  <label
                    htmlFor={`edit-subtitle-${block.id}`}
                    className="mb-1 block text-[11px] font-medium text-text-secondary"
                  >
                    Subtitle
                  </label>
                  <input
                    id={`edit-subtitle-${block.id}`}
                    type="text"
                    value={draftSubtitle}
                    onChange={(e) => setDraftSubtitle(e.target.value)}
                    className="h-9 w-full rounded-lg border border-border-default bg-surface-card px-2.5 text-sm text-text-primary focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`edit-url-${block.id}`}
                    className="mb-1 block text-[11px] font-medium text-text-secondary"
                  >
                    URL
                  </label>
                  <input
                    id={`edit-url-${block.id}`}
                    type="url"
                    value={draftUrl}
                    onChange={(e) => setDraftUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="h-9 w-full rounded-lg border border-border-default bg-surface-card px-2.5 text-sm text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
                  />
                </div>

                {block.type === "product_card" && (
                  <div>
                    <label
                      htmlFor={`edit-price-${block.id}`}
                      className="mb-1 block text-[11px] font-medium text-text-secondary"
                    >
                      Price badge
                    </label>
                    <input
                      id={`edit-price-${block.id}`}
                      type="text"
                      value={draftPrice}
                      onChange={(e) => setDraftPrice(e.target.value)}
                      placeholder="Ã¢â€šÂ¹499"
                      className="h-9 w-full rounded-lg border border-border-default bg-surface-card px-2.5 text-sm text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
                    />
                  </div>
                )}

                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="text-[11px] font-medium text-text-secondary">
                      Thumbnail
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowUrlPaste((p) => !p)}
                      className="text-[11px] font-medium text-text-muted hover:text-text-primary underline underline-offset-2"
                    >
                      {showUrlPaste ? "Hide image URL" : "Paste image URL"}
                    </button>
                  </div>
                  <div className="rounded-lg border border-border-subtle bg-surface-card p-2 space-y-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-border-subtle bg-surface-panel text-text-muted ${
                          draftLayout === "youtube" || draftLayout === "poster"
                            ? "h-10 w-16"
                            : "h-10 w-10"
                        }`}
                      >
                        {draftThumbnail ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={draftThumbnail}
                            alt="Block thumbnail preview"
                            className="h-full w-full object-cover outline-1 -outline-offset-1 outline-black/10"
                          />
                        ) : (
                          <BlockGlyphFallback type={block.type} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-text-primary">
                          {draftThumbnail
                            ? "Thumbnail attached"
                            : "No thumbnail"}
                        </p>
                        <p className="text-[11px] text-text-muted">
                          PNG, JPG or WebP
                        </p>
                      </div>
                      <input
                        ref={thumbInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleThumbChange}
                        className="sr-only"
                        aria-label={`Upload thumbnail for ${block.title}`}
                      />
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => thumbInputRef.current?.click()}
                          className="h-7 rounded-md border border-border-default bg-surface-panel px-2.5 text-[11px] font-medium text-text-primary hover:bg-surface-subtle"
                        >
                          {draftThumbnail ? "Change" : "Upload"}
                        </button>
                        {draftThumbnail && (
                          <button
                            type="button"
                            onClick={() => setDraftThumbnail(undefined)}
                            className="h-7 rounded-md px-2 text-[11px] font-medium text-text-muted hover:bg-blush hover:text-brand"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>

                    {showUrlPaste && (
                      <input
                        type="url"
                        value={
                          draftThumbnail?.startsWith("data:")
                            ? ""
                            : (draftThumbnail ?? "")
                        }
                        onChange={(e) =>
                          setDraftThumbnail(e.target.value || undefined)
                        }
                        placeholder="https://images.example.com/thumb.jpg"
                        aria-label="Thumbnail image URL"
                        className="h-8 w-full rounded-md border border-border-default bg-surface-panel/50 px-2.5 text-xs text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
                      />
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      )}

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-8 rounded-lg px-3 text-xs font-medium text-text-muted hover:bg-surface-subtle hover:text-text-primary"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="h-8 rounded-lg bg-ink px-3.5 text-xs font-semibold text-white hover:bg-ink-soft active:scale-[0.98]"
        >
          Save changes
        </button>
      </div>
    </form>
  );
}
