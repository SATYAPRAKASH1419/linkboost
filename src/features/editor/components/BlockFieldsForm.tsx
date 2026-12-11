"use client";

import { useRef, useState } from "react";
import { BlockViewPicker } from "@/features/editor/components/BlockViewPicker";
import {
  extractYouTubeThumb,
  type BlockCatalogItem,
  type BlockFieldDef,
} from "@/features/editor/data/catalogHelpers";
import type { BlockLayout, BlockMeta } from "@/features/editor/types";

export interface BlockCoreDraft {
  title: string;
  subtitle: string;
  url: string;
  price: string;
  layout: BlockLayout;
  thumbnailUrl?: string;
}

interface BlockFieldsFormProps {
  item: BlockCatalogItem;
  core: BlockCoreDraft;
  meta: BlockMeta;
  errors?: Record<string, string>;
  onCoreChange: (patch: Partial<BlockCoreDraft>) => void;
  onMetaChange: (key: string, value: string | boolean | string[]) => void;
  compact?: boolean;
}

export function BlockFieldsForm({
  item,
  core,
  meta,
  errors = {},
  onCoreChange,
  onMetaChange,
  compact = false,
}: BlockFieldsFormProps) {
  const [showThumbUrlPaste, setShowThumbUrlPaste] = useState(false);
  const [galleryUrlInput, setGalleryUrlInput] = useState("");
  const thumbInputRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);

  function getFieldValue(field: BlockFieldDef): string | boolean | string[] {
    if (field.target === "core") {
      const val = core[field.key as keyof BlockCoreDraft];
      if (val !== undefined) return val as string;
      return (field.defaultValue as string) ?? "";
    }
    const val = meta[field.key];
    if (val !== undefined) return val;
    return (
      field.defaultValue ??
      (field.type === "toggle"
        ? false
        : field.type === "checklist" || field.type === "gallery"
          ? []
          : "")
    );
  }

  function handleFieldChange(
    field: BlockFieldDef,
    value: string | boolean | string[],
  ) {
    if (field.target === "core") {
      const patch: Partial<BlockCoreDraft> = { [field.key]: value };
      if (
        field.key === "url" &&
        typeof value === "string" &&
        item.kind === "youtube" &&
        !core.thumbnailUrl
      ) {
        const ytThumb = extractYouTubeThumb(value);
        if (ytThumb) patch.thumbnailUrl = ytThumb;
      }
      onCoreChange(patch);
    } else {
      onMetaChange(field.key, value);
    }
  }

  function handleThumbUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onCoreChange({ thumbnailUrl: reader.result });
        setShowThumbUrlPaste(false);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function handleGalleryUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const existing = Array.isArray(meta.galleryImages)
      ? meta.galleryImages
      : [];
    const remaining = Math.max(0, 6 - existing.length);
    files.slice(0, remaining).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          const current = Array.isArray(meta.galleryImages)
            ? meta.galleryImages
            : [];
          if (current.length < 6) {
            onMetaChange("galleryImages", [...current, reader.result]);
          }
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }

  const thumbAspectHint =
    core.layout === "youtube" || core.layout === "poster"
      ? "16:9 recommended"
      : "Square 1:1 works best";

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {item.fields.map((field) => {
          const val = getFieldValue(field);
          const err = errors[field.key];
          const spanClass = field.halfWidth ? "sm:col-span-1" : "sm:col-span-2";

          if (field.type === "toggle") {
            const checked = Boolean(val);
            return (
              <div
                key={field.key}
                className={`${spanClass} flex items-center justify-between gap-3 rounded-xl border border-border-default bg-surface-card px-3 py-2.5`}
              >
                <span className="text-xs font-medium text-text-primary">
                  {field.label}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  onClick={() => handleFieldChange(field, !checked)}
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                    checked ? "bg-[#15803D]" : "bg-border-default"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
                      checked ? "translate-x-4.5" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            );
          }

          if (field.type === "checklist") {
            const selected = Array.isArray(val) ? val : [];
            return (
              <div key={field.key} className={spanClass}>
                <label className="mb-1.5 block text-[11px] font-medium text-text-secondary">
                  {field.label}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(field.options ?? []).map((opt) => {
                    const active = selected.includes(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          const next = active
                            ? selected.filter((v) => v !== opt.value)
                            : [...selected, opt.value];
                          handleFieldChange(field, next);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
                          active
                            ? "border-ink bg-ink text-white"
                            : "border-border-default bg-surface-card text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }

          if (field.type === "gallery") {
            const images = Array.isArray(val) ? val : [];
            return (
              <div key={field.key} className={spanClass}>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-[11px] font-medium text-text-secondary">
                    {field.label} ({images.length}/6)
                  </label>
                  <button
                    type="button"
                    onClick={() => galleryFileRef.current?.click()}
                    disabled={images.length >= 6}
                    className="rounded-lg border border-border-default bg-surface-card px-2.5 py-1 text-[11px] font-medium text-text-primary hover:bg-surface-panel disabled:opacity-45"
                  >
                    + Upload image
                  </button>
                  <input
                    ref={galleryFileRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryUpload}
                    className="hidden"
                  />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="url"
                    value={galleryUrlInput}
                    onChange={(e) => setGalleryUrlInput(e.target.value)}
                    placeholder="Or paste an image URL and click Add..."
                    className="h-9 flex-1 rounded-xl border border-border-default bg-surface-card px-3 text-xs text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={!galleryUrlInput.trim() || images.length >= 6}
                    onClick={() => {
                      const trimmed = galleryUrlInput.trim();
                      if (!trimmed || images.length >= 6) return;
                      handleFieldChange(field, [...images, trimmed]);
                      setGalleryUrlInput("");
                    }}
                    className="h-9 rounded-xl bg-surface-panel border border-border-default px-3 text-xs font-semibold text-text-primary hover:bg-surface-card disabled:opacity-45"
                  >
                    Add
                  </button>
                </div>
                {images.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {images.map((src, idx) => (
                      <div
                        key={`${src}-${idx}`}
                        className="group relative aspect-square overflow-hidden rounded-xl border border-border-subtle bg-surface-panel"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          aria-label="Remove image"
                          onClick={() =>
                            handleFieldChange(
                              field,
                              images.filter((_, i) => i !== idx),
                            )
                          }
                          className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-[10px] font-bold text-white opacity-90 hover:bg-black"
                        >
                          Ãƒâ€”
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                {field.helperText && (
                  <p className="mt-1 text-[11px] text-text-muted">
                    {field.helperText}
                  </p>
                )}
              </div>
            );
          }

          if (field.type === "select") {
            return (
              <div key={field.key} className={spanClass}>
                <label className="mb-1 block text-[11px] font-medium text-text-secondary">
                  {field.label}
                  {field.required && (
                    <span className="text-brand ml-0.5">*</span>
                  )}
                </label>
                <select
                  value={String(val)}
                  onChange={(e) => handleFieldChange(field, e.target.value)}
                  className="h-9 w-full rounded-xl border border-border-default bg-surface-card px-3 text-xs text-text-primary focus:border-ink focus:outline-none"
                >
                  {(field.options ?? []).map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            );
          }

          if (field.type === "textarea") {
            return (
              <div key={field.key} className={spanClass}>
                <label className="mb-1 block text-[11px] font-medium text-text-secondary">
                  {field.label}
                  {field.required && (
                    <span className="text-brand ml-0.5">*</span>
                  )}
                </label>
                <textarea
                  rows={3}
                  value={String(val)}
                  onChange={(e) => handleFieldChange(field, e.target.value)}
                  placeholder={field.placeholder}
                  className={`w-full rounded-xl border bg-surface-card px-3 py-2 text-xs text-text-primary placeholder:text-text-subtle focus:outline-none ${
                    err
                      ? "border-brand focus:border-brand"
                      : "border-border-default focus:border-ink"
                  }`}
                />
                {err && <p className="mt-1 text-[11px] text-brand">{err}</p>}
              </div>
            );
          }

          return (
            <div key={field.key} className={spanClass}>
              <label className="mb-1 block text-[11px] font-medium text-text-secondary">
                {field.label}
                {field.required && <span className="text-brand ml-0.5">*</span>}
              </label>
              <input
                type={
                  field.type === "url"
                    ? "url"
                    : field.type === "number"
                      ? "number"
                      : "text"
                }
                value={String(val)}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder={field.placeholder}
                className={`h-9 w-full rounded-xl border bg-surface-card px-3 text-xs text-text-primary placeholder:text-text-subtle focus:outline-none ${
                  err
                    ? "border-brand focus:border-brand"
                    : "border-border-default focus:border-ink"
                }`}
              />
              {err && <p className="mt-1 text-[11px] text-brand">{err}</p>}
            </div>
          );
        })}
      </div>

      {/* Layout picker */}
      {item.supportsLayout && (
        <div className="pt-1">
          <BlockViewPicker
            value={core.layout}
            onChange={(layout) => onCoreChange({ layout })}
            compact={compact}
          />
        </div>
      )}

      {/* Optional thumbnail */}
      {item.supportsThumbnail && (
        <div className="rounded-xl border border-border-subtle bg-surface-card p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium text-text-secondary">
                {item.thumbnailLabel ?? "Thumbnail image (optional)"}
              </p>
              <p className="text-[10px] text-text-subtle">
                {item.thumbnailHint ?? thumbAspectHint}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => thumbInputRef.current?.click()}
                className="rounded-lg border border-border-default bg-surface-panel px-2.5 py-1 text-[11px] font-medium text-text-primary hover:bg-surface-card"
              >
                {core.thumbnailUrl ? "Replace" : "Upload"}
              </button>
              <button
                type="button"
                onClick={() => setShowThumbUrlPaste((v) => !v)}
                className="rounded-lg border border-border-default bg-surface-card px-2.5 py-1 text-[11px] font-medium text-text-secondary hover:text-text-primary"
              >
                {showThumbUrlPaste ? "Hide URL" : "Paste URL"}
              </button>
              {core.thumbnailUrl && (
                <button
                  type="button"
                  onClick={() => onCoreChange({ thumbnailUrl: undefined })}
                  className="rounded-lg px-2 py-1 text-[11px] font-medium text-brand hover:bg-blush"
                >
                  Remove
                </button>
              )}
              <input
                ref={thumbInputRef}
                type="file"
                accept="image/*"
                onChange={handleThumbUpload}
                className="hidden"
              />
            </div>
          </div>

          {showThumbUrlPaste && (
            <input
              type="url"
              value={
                core.thumbnailUrl?.startsWith("data:")
                  ? ""
                  : (core.thumbnailUrl ?? "")
              }
              onChange={(e) =>
                onCoreChange({ thumbnailUrl: e.target.value || undefined })
              }
              placeholder="https://images.unsplash.com/..."
              className="h-8 w-full rounded-lg border border-border-default bg-surface-panel px-2.5 text-xs text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
            />
          )}

          {core.thumbnailUrl && (
            <div className="flex items-center gap-2.5 pt-0.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={core.thumbnailUrl}
                alt="Block thumbnail preview"
                className={`rounded-lg object-cover outline-1 -outline-offset-1 outline-black/10 ${
                  core.layout === "youtube" || core.layout === "poster"
                    ? "h-12 w-20"
                    : "h-11 w-11"
                }`}
              />
              <span className="text-[11px] text-text-muted">
                Thumbnail ready
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
