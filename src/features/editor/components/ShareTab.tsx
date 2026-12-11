"use client";

import { useEffect, useState } from "react";
import type { QrCodeSettings } from "@/features/editor/types";
import {
  buildQrSvgString,
  verifyQrScannable,
} from "@/features/editor/data/qrUtils";
import { ToggleRow } from "@/features/editor/components/QrControlsPrimitives";
import { QrCustomizationSections } from "@/features/editor/components/QrCustomizationSections";

interface ShareTabProps {
  pageUrl: string;
  username: string;
  displayName: string;
  copied: boolean;
  onCopy: () => void;
  qrSettings: QrCodeSettings;
  onChange: (patch: Partial<QrCodeSettings>) => void;
  onReset: () => void;
  saveStatus: "saved" | "saving";
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

export function ShareTab({
  pageUrl,
  username,
  displayName,
  copied: _copied,
  onCopy: _onCopy,
  qrSettings,
  onChange,
  onReset,
  saveStatus,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: ShareTabProps) {
  const [scanState, setScanState] = useState<
    "checking" | "ok" | "warn" | "unavailable"
  >("checking");

  const fullUrl = username.trim()
    ? pageUrl
    : process.env.NEXT_PUBLIC_SITE_URL || "https://crowdup.bio";
  const initialChar =
    (displayName.trim() || username.trim() || "L").replace(/^@/, "")[0] || "L";

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (!active) return;
      setScanState("checking");
      verifyQrScannable(qrSettings, fullUrl, initialChar).then((ok) => {
        if (!active) return;
        if (ok === null) setScanState("unavailable");
        else setScanState(ok ? "ok" : "warn");
      });
    }, 260);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [qrSettings, fullUrl, initialChar]);

  function handleDownloadSvg() {
    const svg = buildQrSvgString(qrSettings, fullUrl, initialChar, {
      width: 600,
    });
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objectUrl;
    a.download = `${username || "crowdup"}-qr.svg`;
    a.click();
    URL.revokeObjectURL(objectUrl);
  }

  function handleDownloadPng() {
    const size = 900;
    const svg = buildQrSvgString(qrSettings, fullUrl, initialChar, {
      width: size,
    });
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, size, size);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const objectUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = objectUrl;
        a.download = `${username || "crowdup"}-qr.png`;
        a.click();
        URL.revokeObjectURL(objectUrl);
      }, "image/png");
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Share Card &amp; QR
          </h2>
          <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
            Visitors tap Share and the page flips 180Â° to this artifact.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-stone-500 dark:text-zinc-400">
            {saveStatus === "saving" ? "Savingâ€¦" : "Saved"}
          </span>
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            aria-label="Undo QR change"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-700 dark:text-zinc-200 hover:border-rose-500 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 14 4 9l5-5" />
              <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            aria-label="Redo QR change"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-700 dark:text-zinc-200 hover:border-rose-500 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 14 5-5-5-5" />
              <path d="M20 9H10a6 6 0 0 0 0 12h3" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-8 items-center rounded-lg border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 px-2.5 text-xs font-medium text-stone-600 dark:text-zinc-300 hover:border-rose-500 hover:text-stone-900 dark:hover:text-white cursor-pointer transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      <QrCustomizationSections
        qrSettings={qrSettings}
        fullUrl={fullUrl}
        initialChar={initialChar}
        scanState={scanState}
        onChange={onChange}
      />

      <div className="space-y-2.5 pb-5 border-b border-stone-200/80 dark:border-zinc-800">
        <ToggleRow
          label="Show download QR on share card"
          checked={qrSettings.showDownloadQr ?? true}
          onToggle={() =>
            onChange({ showDownloadQr: !(qrSettings.showDownloadQr ?? true) })
          }
        />
        <ToggleRow
          label="Show share actions on share card"
          checked={qrSettings.showShareActions ?? true}
          onToggle={() =>
            onChange({
              showShareActions: !(qrSettings.showShareActions ?? true),
            })
          }
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleDownloadPng}
          className="py-2 rounded-xl border border-stone-200 dark:border-zinc-800 hover:border-rose-500 text-xs font-medium text-stone-700 dark:text-zinc-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          Export QR (.png)
        </button>
        <button
          type="button"
          onClick={handleDownloadSvg}
          className="py-2 rounded-xl border border-stone-200 dark:border-zinc-800 hover:border-rose-500 text-xs font-medium text-stone-700 dark:text-zinc-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          Export vector (.svg)
        </button>
      </div>
    </div>
  );
}
