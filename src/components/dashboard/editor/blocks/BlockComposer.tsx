'use client';

import { useEffect, useRef, useState } from 'react';
import { BlockViewPicker } from './BlockViewPicker';
import type { BlockLayout, EditorBlock } from '../types';

interface BlockComposerProps {
  onAdd: (input: {
    type: EditorBlock['type'];
    layout?: BlockLayout;
    title: string;
    url?: string;
    price?: string;
    thumbnailUrl?: string;
  }) => void;
  onCancel: () => void;
}

const TYPE_OPTIONS: {
  id: EditorBlock['type'];
  label: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'link',
    label: 'Link',
    desc: 'URL or video',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
        <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
      </svg>
    ),
  },
  {
    id: 'product_card',
    label: 'Product',
    desc: 'Offer or 1:1',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 3h12l3 5-9 13L3 8z" />
      </svg>
    ),
  },
  {
    id: 'header',
    label: 'Header',
    desc: 'Section label',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 6h16" />
        <path d="M4 12h10" />
      </svg>
    ),
  },
];

export function BlockComposer({ onAdd, onCancel }: BlockComposerProps) {
  const [type, setType] = useState<EditorBlock['type']>('link');
  const [layout, setLayout] = useState<BlockLayout>('classic');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [price, setPrice] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState<string | undefined>(undefined);
  const [showUrlPaste, setShowUrlPaste] = useState(false);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  function handleThumbnailChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setThumbnailUrl(reader.result);
        setShowUrlPaste(false);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      type,
      layout: type === 'header' ? 'classic' : layout,
      title,
      url: type === 'header' ? undefined : url,
      price: type === 'product_card' ? price : undefined,
      thumbnailUrl: type === 'header' ? undefined : thumbnailUrl,
    });
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onCancel();
    }
  }

  const titlePlaceholder =
    type === 'header'
      ? 'e.g. Shop, Latest videos, Resources'
      : type === 'link'
        ? 'e.g. Watch my latest YouTube breakdown'
        : 'e.g. 1:1 Portfolio Review';

  const thumbAspectHint =
    layout === 'youtube' || layout === 'poster'
      ? '16:9 recommended'
      : 'Square 1:1 works best';

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      className="rounded-2xl border border-border-default bg-surface-panel/75 p-3.5 space-y-3 shadow-xs"
      aria-label="Add new block"
    >
      {/* Top bar + compact 3-type segmented control */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl bg-surface-card p-1 border border-border-subtle" role="radiogroup" aria-label="Block type">
          {TYPE_OPTIONS.map((opt) => {
            const selected = type === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setType(opt.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  selected
                    ? 'bg-ink text-white shadow-xs'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {opt.icon}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-md px-2 py-1 text-[11px] font-medium text-text-muted transition-colors hover:bg-surface-subtle hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Esc to close
        </button>
      </div>

      {/* Compact fields */}
      <div className="grid gap-2.5 sm:grid-cols-12">
        <div className={type === 'product_card' ? 'sm:col-span-8' : 'sm:col-span-12'}>
          <label
            htmlFor="new-block-title"
            className="mb-1 block text-[11px] font-medium text-text-secondary"
          >
            {type === 'header' ? 'Section label' : 'Title'}
          </label>
          <input
            ref={titleInputRef}
            id="new-block-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={titlePlaceholder}
            className="h-9 w-full rounded-xl border border-border-default bg-surface-card px-3 text-sm text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
          />
        </div>

        {type === 'product_card' && (
          <div className="sm:col-span-4">
            <label
              htmlFor="new-block-price"
              className="mb-1 block text-[11px] font-medium text-text-secondary"
            >
              Price <span className="text-text-subtle">(optional)</span>
            </label>
            <input
              id="new-block-price"
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="₹499"
              className="h-9 w-full rounded-xl border border-border-default bg-surface-card px-3 text-sm text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
            />
          </div>
        )}

        {type !== 'header' && (
          <div className="sm:col-span-12">
            <label
              htmlFor="new-block-url"
              className="mb-1 block text-[11px] font-medium text-text-secondary"
            >
              {type === 'product_card' ? 'Checkout URL' : 'Destination URL'}{' '}
              <span className="text-text-subtle">(optional)</span>
            </label>
            <input
              id="new-block-url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="h-9 w-full rounded-xl border border-border-default bg-surface-card px-3 text-sm text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Block view + Thumbnail (hidden for section header) */}
      {type !== 'header' && (
        <>
          <BlockViewPicker value={layout} onChange={setLayout} compact />

          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <p className="text-[11px] font-medium text-text-secondary">
                Thumbnail <span className="text-text-subtle">(optional)</span>
              </p>
              <button
                type="button"
                onClick={() => setShowUrlPaste((p) => !p)}
                className="text-[11px] font-medium text-text-muted hover:text-text-primary underline underline-offset-2"
              >
                {showUrlPaste ? 'Hide image URL' : 'Paste image URL'}
              </button>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-card p-2 space-y-2">
              <div className="flex items-center gap-3">
                <div
                  className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface-panel text-text-muted ${
                    layout === 'youtube' || layout === 'poster' ? 'h-10 w-16' : 'h-10 w-10'
                  }`}
                >
                  {thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumbnailUrl}
                      alt="Block thumbnail preview"
                      className="h-full w-full object-cover outline-1 -outline-offset-1 outline-black/10"
                    />
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="9" cy="9" r="2" />
                      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                    </svg>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-text-primary truncate">
                    {thumbnailUrl ? 'Thumbnail ready' : 'Add a thumbnail image'}
                  </p>
                  <p className="text-[11px] text-text-muted">
                    {thumbAspectHint}
                  </p>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleThumbnailChange}
                  className="sr-only"
                  aria-label="Upload block thumbnail"
                />
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="h-7 rounded-lg border border-border-default bg-surface-panel px-2.5 text-[11px] font-medium text-text-primary transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    {thumbnailUrl ? 'Change' : 'Upload'}
                  </button>
                  {thumbnailUrl && (
                    <button
                      type="button"
                      onClick={() => setThumbnailUrl(undefined)}
                      className="h-7 rounded-lg px-2 text-[11px] font-medium text-text-muted transition-colors hover:bg-blush hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              {showUrlPaste && (
                <input
                  type="url"
                  value={thumbnailUrl?.startsWith('data:') ? '' : (thumbnailUrl ?? '')}
                  onChange={(e) => setThumbnailUrl(e.target.value || undefined)}
                  placeholder="https://images.example.com/thumb.jpg"
                  aria-label="Thumbnail image URL"
                  className="h-8 w-full rounded-lg border border-border-default bg-surface-panel/50 px-2.5 text-xs text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
                />
              )}
            </div>
          </div>
        </>
      )}

      <div className="flex items-center justify-end gap-2 pt-0.5">
        <button
          type="button"
          onClick={onCancel}
          className="h-8 rounded-xl px-3 text-xs font-medium text-text-muted transition-colors hover:bg-surface-subtle hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!title.trim()}
          className="h-8 rounded-xl bg-ink px-3.5 text-xs font-semibold text-white transition-all hover:bg-ink-soft active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Add to page
        </button>
      </div>
    </form>
  );
}
