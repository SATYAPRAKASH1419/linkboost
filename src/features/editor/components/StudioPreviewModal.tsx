"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Check,
  Copy,
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  STUDIO_COPY,
  STUDIO_DEVICES,
  STUDIO_LIMITS,
  type StudioDeviceMode,
} from "@/features/editor/data/studioConfig";
import { EditorPhonePreview } from "@/features/editor/components/EditorPhonePreview";
import type { PublicPageRenderData } from "@/lib/publicPageConfig";

interface StudioPreviewModalProps {
  open: boolean;
  pageUrl: string;
  initialDevice: StudioDeviceMode;
  initialShareFlipped?: boolean;
  pageData: PublicPageRenderData;
  onClose: () => void;
}

const DEVICE_ICONS: Record<StudioDeviceMode, LucideIcon> = {
  mobile: Smartphone,
  tablet: Tablet,
  desktop: Monitor,
};

export function StudioPreviewModal({
  open,
  pageUrl,
  initialDevice,
  initialShareFlipped = false,
  pageData,
  onClose,
}: StudioPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [device, setDevice] = useState<StudioDeviceMode>(initialDevice);
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setDevice(initialDevice);
      setFlipped(Boolean(initialShareFlipped));
    }
  }

  // Sync open prop with native <dialog> top-layer modal API
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Progressive enhancement light-dismiss fallback where `closedby="any"` is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), STUDIO_LIMITS.clipboardFeedbackMs);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        onClose();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#121214]/94 text-white backdrop-blur-md p-0 border-0 backdrop:bg-black/60 open:flex open:flex-col"
    >
      <h1 id={titleId} className="sr-only">
        {STUDIO_COPY.previewModal.srTitle}
      </h1>

      {/* Top Preview Bar */}
      <div className="px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 shrink-0">
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-2 text-xs font-mono-tabular text-zinc-300 hover:text-white transition-colors cursor-pointer truncate max-w-[240px]"
        >
          <span className="truncate">{pageUrl}</span>
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          ) : (
            <Copy className="w-3.5 h-3.5 opacity-60 shrink-0" />
          )}
        </button>

        <div
          className="flex items-center gap-1 p-1 rounded-xl bg-white/10"
          role="radiogroup"
          aria-label={STUDIO_COPY.previewModal.deviceGroupAria}
        >
          {STUDIO_DEVICES.map((d) => {
            const Icon = DEVICE_ICONS[d.id];
            const active = device === d.id;
            return (
              <button
                key={d.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setDevice(d.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "bg-white text-stone-900"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{d.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>
              {flipped
                ? STUDIO_COPY.previewModal.showPage
                : STUDIO_COPY.previewModal.flipQr}
            </span>
          </button>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="px-4 py-2 rounded-xl bg-white text-stone-900 hover:bg-stone-100 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>{STUDIO_COPY.previewModal.close}</span>
          </button>
        </div>
      </div>

      {/* Centered Stage */}
      <div className="flex-1 min-h-0 flex items-center justify-center overflow-auto p-6 studio-scroll">
        <EditorPhonePreview
          pageData={pageData}
          previewMode={device}
          fullscreenDesktop={device === "desktop"}
          isShareFlipped={flipped}
          onShareFlipChange={setFlipped}
        />
      </div>
    </dialog>
  );
}
