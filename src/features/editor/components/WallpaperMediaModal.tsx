"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { DEFAULT_WALLPAPER_TRANSFORM } from "@/features/editor/data/themeConstants";
import type { WallpaperTransform } from "@/features/editor/types";

interface WallpaperMediaModalProps {
  mediaType: "image" | "video";
  mediaUrl: string | null;
  transform: WallpaperTransform;
  accentColor: string;
  onClose: () => void;
  onSave: (nextUrl: string | null, nextTransform: WallpaperTransform) => void;
}

export function WallpaperMediaModal({
  mediaType,
  mediaUrl,
  transform,
  accentColor,
  onClose,
  onSave,
}: WallpaperMediaModalProps) {
  const [draftUrl, setDraftUrl] = useState<string | null>(mediaUrl);
  const [draftTransform, setDraftTransform] =
    useState<WallpaperTransform>(transform);
  const [urlInput, setUrlInput] = useState<string>(
    mediaUrl && !mediaUrl.startsWith("data:") && !mediaUrl.startsWith("blob:")
      ? mediaUrl
      : "",
  );
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const dragStartRef = useRef<{
    x: number;
    y: number;
    ox: number;
    oy: number;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isImage = mediaType === "image";
  const MAX_BYTES = isImage ? 5 * 1024 * 1024 : 25 * 1024 * 1024;
  const ALLOWED_TYPES = isImage
    ? ["image/png", "image/jpeg", "image/webp"]
    : ["video/mp4", "video/webm", "video/quicktime"];

  const isDirty =
    draftUrl !== mediaUrl ||
    draftTransform.zoom !== transform.zoom ||
    draftTransform.offsetX !== transform.offsetX ||
    draftTransform.offsetY !== transform.offsetY ||
    draftTransform.overlayOpacity !== transform.overlayOpacity;

  function requestClose() {
    if (isDirty) {
      setConfirmDiscard(true);
      return;
    }
    onClose();
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (isDirty) {
          setConfirmDiscard(true);
        } else {
          onClose();
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, isDirty]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadError(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setUploadError(
        isImage
          ? "Unsupported file type. Please choose a JPG, PNG, or WebP image."
          : "Unsupported file type. Please choose an MP4, WebM, or MOV video.",
      );
      return;
    }
    if (file.size > MAX_BYTES) {
      setUploadError(
        isImage
          ? "Image exceeds the 5 MB limit. Please choose a smaller file."
          : "Video exceeds the 25 MB limit. Please choose a smaller clip.",
      );
      return;
    }

    if (!isImage) {
      const objectUrl = URL.createObjectURL(file);
      setDraftUrl(objectUrl);
      setUrlInput("");
      setDraftTransform((prev) => ({
        ...DEFAULT_WALLPAPER_TRANSFORM,
        aspectRatio: prev.aspectRatio,
      }));
      return;
    }

    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraftUrl(reader.result);
        setUrlInput("");
        setDraftTransform((prev) => ({
          ...DEFAULT_WALLPAPER_TRANSFORM,
          aspectRatio: prev.aspectRatio,
        }));
      } else {
        setUploadError("Could not read the selected image.");
      }
      setUploading(false);
    };
    reader.onerror = () => {
      setUploadError("Failed to read the image file. Please try again.");
      setUploading(false);
    };
    reader.readAsDataURL(file);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (!draftUrl || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: draftTransform.offsetX,
      oy: draftTransform.offsetY,
    };
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging || !dragStartRef.current) return;
    const dx = ((e.clientX - dragStartRef.current.x) / 140) * 50;
    const dy = ((e.clientY - dragStartRef.current.y) / 180) * 50;
    const clamp = (v: number) => Math.max(-50, Math.min(50, Math.round(v)));
    setDraftTransform((prev) => ({
      ...prev,
      offsetX: clamp(dragStartRef.current!.ox - dx),
      offsetY: clamp(dragStartRef.current!.oy - dy),
    }));
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    setDragging(false);
    dragStartRef.current = null;
  }

  const modalNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isImage ? "Edit image wallpaper" : "Edit video wallpaper"}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
      className="studio-darkroom fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 overscroll-contain overflow-y-auto"
    >
      <div className="studio-inspector w-full max-w-md rounded-2xl border border-border-default bg-surface-card text-text-primary p-5 shadow-xl space-y-4 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-text-primary">
                {isImage ? "Image wallpaper" : "Video wallpaper"}
              </h3>
              <span className="rounded-full bg-wine px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blush">
                Pro Preview
              </span>
            </div>
            <p className="text-xs text-text-muted mt-0.5">
              {isImage
                ? "Frame and crop your background photo for mobile & desktop."
                : "Upload a looping clip and frame its focal point for mobile screens."}
            </p>
          </div>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close wallpaper media editor"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-surface-panel hover:text-text-primary"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {confirmDiscard && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300/70 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950"
          >
            <span className="font-medium">
              Discard unsaved wallpaper changes?
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setConfirmDiscard(false)}
                className="rounded-lg px-2.5 py-1 font-medium text-amber-900 hover:bg-amber-100"
              >
                Keep editing
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-amber-900 px-2.5 py-1 font-semibold text-white hover:bg-amber-950"
              >
                Discard
              </button>
            </div>
          </div>
        )}

        {uploadError && (
          <p
            role="alert"
            className="rounded-xl border border-brand/30 bg-blush/50 px-3.5 py-2 text-xs text-brand"
          >
            {uploadError}
          </p>
        )}

        {/* Interactive Crop Stage */}
        <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-border-subtle bg-surface-panel/60 p-4">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative flex w-36 aspect-[9/16] items-center justify-center overflow-hidden rounded-2xl border-2 border-surface-card bg-[#121216] shadow-md select-none touch-none transition-all ${
              draftUrl
                ? dragging
                  ? "cursor-grabbing"
                  : "cursor-grab"
                : "cursor-default"
            }`}
          >
            {draftUrl ? (
              isImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={draftUrl}
                  alt="Wallpaper crop preview"
                  draggable={false}
                  className="h-full w-full object-cover pointer-events-none"
                  style={{
                    objectPosition: `${50 + draftTransform.offsetX}% ${50 + draftTransform.offsetY}%`,
                    transform: `scale(${draftTransform.zoom})`,
                    transformOrigin: `${50 + draftTransform.offsetX}% ${50 + draftTransform.offsetY}%`,
                  }}
                />
              ) : (
                <video
                  src={draftUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover pointer-events-none"
                  style={{
                    objectPosition: `${50 + draftTransform.offsetX}% ${50 + draftTransform.offsetY}%`,
                    transform: `scale(${draftTransform.zoom})`,
                    transformOrigin: `${50 + draftTransform.offsetX}% ${50 + draftTransform.offsetY}%`,
                  }}
                />
              )
            ) : (
              <div
                className="h-full w-full flex flex-col items-center justify-center p-3 text-center"
                style={{
                  background: `radial-gradient(circle at 25% 25%, ${accentColor}99 0%, transparent 60%), linear-gradient(160deg, #18181B, #27272A)`,
                }}
              >
                <span className="text-[11px] font-semibold text-white/90">
                  {isImage ? "No image selected" : "Ambient motion"}
                </span>
                <span className="text-[10px] text-white/65 mt-0.5">
                  {isImage
                    ? "Upload or paste URL below"
                    : "Upload MP4/WebM or paste URL"}
                </span>
              </div>
            )}

            {/* Scrim overlay preview */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundColor: `rgba(0, 0, 0, ${draftTransform.overlayOpacity / 100})`,
              }}
            />
          </div>

          <p className="text-[11px] text-text-muted text-center">
            {draftUrl
              ? "Drag to reposition focal point Â· Adjust zoom & dim below"
              : isImage
                ? "PNG, JPG or WebP Â· Max 5 MB"
                : "MP4, WebM or MOV Â· Muted loop Â· Max 25 MB"}
          </p>
        </div>

        {/* Zoom & Scrim Controls */}
        <div className="space-y-3">
          {draftUrl && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="wp-zoom-range"
                  className="text-xs font-medium text-text-secondary"
                >
                  Zoom ({Math.round(draftTransform.zoom * 100)}%)
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setDraftTransform((prev) => ({
                      ...prev,
                      zoom: 1,
                      offsetX: 0,
                      offsetY: 0,
                    }))
                  }
                  className="text-xs font-medium text-text-muted hover:text-text-primary underline underline-offset-2"
                >
                  Reset crop
                </button>
              </div>
              <input
                id="wp-zoom-range"
                type="range"
                min={1}
                max={2.5}
                step={0.05}
                value={draftTransform.zoom}
                onChange={(e) =>
                  setDraftTransform((prev) => ({
                    ...prev,
                    zoom: parseFloat(e.target.value),
                  }))
                }
                className="w-full accent-ink cursor-pointer"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="wp-dim-range"
                className="text-xs font-medium text-text-secondary"
              >
                Backdrop dim ({draftTransform.overlayOpacity}%)
              </label>
              <span className="text-[11px] text-text-muted">
                Improves text readability
              </span>
            </div>
            <input
              id="wp-dim-range"
              type="range"
              min={0}
              max={70}
              step={5}
              value={draftTransform.overlayOpacity}
              onChange={(e) =>
                setDraftTransform((prev) => ({
                  ...prev,
                  overlayOpacity: parseInt(e.target.value, 10),
                }))
              }
              className="w-full accent-ink cursor-pointer"
            />
          </div>

          {/* Direct URL paste */}
          <div>
            <label
              htmlFor="wp-media-url"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Or paste {isImage ? "image" : "video"} URL
            </label>
            <input
              id="wp-media-url"
              type="url"
              value={urlInput}
              onChange={(e) => {
                const v = e.target.value;
                setUrlInput(v);
                setDraftUrl(v.trim() || null);
              }}
              placeholder={
                isImage
                  ? "https://images.unsplash.com/..."
                  : "https://example.com/loop.mp4"
              }
              className="w-full h-9 rounded-lg border border-border-default bg-surface-card px-3 text-xs text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
            />
          </div>
        </div>

        {/* Upload / Remove / Save footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4">
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept={
                isImage
                  ? "image/png,image/jpeg,image/webp"
                  : "video/mp4,video/webm,video/quicktime"
              }
              onChange={handleFileChange}
              className="sr-only"
              aria-label={
                isImage ? "Upload background image" : "Upload background video"
              }
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="h-9 rounded-xl border border-border-default bg-surface-panel px-3 text-xs font-semibold text-text-primary hover:bg-surface-subtle disabled:opacity-50 transition-colors"
            >
              {uploading
                ? "Loading..."
                : draftUrl
                  ? "Replace"
                  : isImage
                    ? "Upload image"
                    : "Upload video"}
            </button>
            {draftUrl && (
              <button
                type="button"
                onClick={() => {
                  setDraftUrl(null);
                  setUrlInput("");
                }}
                className="h-9 rounded-xl px-2.5 text-xs font-medium text-text-muted hover:bg-blush hover:text-brand transition-colors"
              >
                Remove
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={requestClose}
              className="h-9 rounded-xl px-3 text-xs font-medium text-text-muted hover:bg-surface-panel hover:text-text-primary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onSave(draftUrl, draftTransform);
                onClose();
              }}
              className="h-9 rounded-xl bg-ink px-4 text-xs font-semibold text-white hover:bg-ink-soft active:scale-[0.98]"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalNode, document.body);
}
