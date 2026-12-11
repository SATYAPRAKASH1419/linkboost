"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { DEFAULT_AVATAR_TRANSFORM } from "@/features/editor/data/headerBioConstants";
import type { AvatarTransform } from "@/features/editor/types";

interface AvatarEditorModalProps {
  avatarUrl: string | null;
  transform: AvatarTransform;
  initialLetter: string;
  promptReason?: string | null;
  onClose: () => void;
  onSave: (nextUrl: string | null, nextTransform: AvatarTransform) => void;
}

export function AvatarEditorModal({
  avatarUrl,
  transform,
  initialLetter,
  promptReason,
  onClose,
  onSave,
}: AvatarEditorModalProps) {
  const [draftUrl, setDraftUrl] = useState<string | null>(avatarUrl);
  const [draftTransform, setDraftTransform] =
    useState<AvatarTransform>(transform);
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

  const MAX_FILE_BYTES = 5 * 1024 * 1024;
  const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];

  const isDirty =
    draftUrl !== avatarUrl ||
    draftTransform.zoom !== transform.zoom ||
    draftTransform.offsetX !== transform.offsetX ||
    draftTransform.offsetY !== transform.offsetY;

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
        "Unsupported file type. Please choose a JPG, PNG, or WebP image.",
      );
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setUploadError(
        "Image exceeds the 5 MB limit. Please choose a smaller file.",
      );
      return;
    }

    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraftUrl(reader.result);
        setDraftTransform(DEFAULT_AVATAR_TRANSFORM);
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
    const dx = ((e.clientX - dragStartRef.current.x) / 180) * 100;
    const dy = ((e.clientY - dragStartRef.current.y) / 180) * 100;
    const clamp = (v: number) => Math.max(-45, Math.min(45, Math.round(v)));
    setDraftTransform((prev) => ({
      ...prev,
      offsetX: clamp(dragStartRef.current!.ox + dx),
      offsetY: clamp(dragStartRef.current!.oy + dy),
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
      aria-label="Edit profile photo"
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
      className="studio-darkroom fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 overscroll-contain"
    >
      <div className="studio-inspector w-full max-w-md rounded-2xl border border-border-default bg-surface-card text-text-primary p-5 shadow-xl space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              {promptReason
                ? `Add a photo for ${promptReason}`
                : "Profile photo"}
            </h3>
            <p className="text-xs text-text-muted mt-0.5">
              {promptReason
                ? "This header style uses your photo. Upload and cropâ€”your original is preserved."
                : "400 Ã— 400 px recommended. Your original image is always preserved."}
            </p>
          </div>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close photo editor"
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
            <span className="font-medium">Discard unsaved crop changes?</span>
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
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border-subtle bg-surface-panel/60 p-5">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border-2 border-surface-card bg-ink text-4xl font-display text-white shadow-md select-none touch-none ${
              draftUrl
                ? dragging
                  ? "cursor-grabbing"
                  : "cursor-grab"
                : "cursor-default"
            }`}
          >
            {draftUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={draftUrl}
                alt="Crop preview"
                draggable={false}
                className="h-full w-full object-cover pointer-events-none"
                style={{
                  transform: `translate(${draftTransform.offsetX}%, ${draftTransform.offsetY}%) scale(${draftTransform.zoom})`,
                  transformOrigin: "center",
                }}
              />
            ) : (
              <span>{initialLetter}</span>
            )}
          </div>

          <p className="text-[11px] text-text-muted text-center">
            {draftUrl
              ? "Drag photo to reposition Â· Use slider below to zoom"
              : "PNG, JPG or WebP Â· 400 Ã— 400 px recommended"}
          </p>
        </div>

        {/* Zoom & Reset Controls */}
        {draftUrl && (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="avatar-zoom-range"
                className="text-xs font-medium text-text-secondary"
              >
                Zoom ({Math.round(draftTransform.zoom * 100)}%)
              </label>
              <button
                type="button"
                onClick={() => setDraftTransform(DEFAULT_AVATAR_TRANSFORM)}
                className="text-xs font-medium text-text-muted hover:text-text-primary underline underline-offset-2"
              >
                Reset crop
              </button>
            </div>
            <input
              id="avatar-zoom-range"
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

        {/* Upload / Remove / Save footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4">
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Upload new profile photo"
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
                  ? "Upload new"
                  : "Upload photo"}
            </button>
            {draftUrl && (
              <button
                type="button"
                onClick={() => {
                  setDraftUrl(null);
                  setDraftTransform(DEFAULT_AVATAR_TRANSFORM);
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
