'use client';

import { useEffect, useState } from 'react';
import type { QrCodeSettings } from '../types';
import { buildQrSvgString, verifyQrScannable } from '../qr/qrUtils';
import { ToggleRow } from './share/QrControlsPrimitives';
import { ShareLinkBar } from './share/ShareLinkBar';
import { QrCustomizationSections } from './share/QrCustomizationSections';

interface ShareTabProps {
  pageUrl: string;
  username: string;
  displayName: string;
  copied: boolean;
  onCopy: () => void;
  qrSettings: QrCodeSettings;
  onChange: (patch: Partial<QrCodeSettings>) => void;
  onReset: () => void;
  saveStatus: 'saved' | 'saving';
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

export function ShareTab({
  pageUrl,
  username,
  displayName,
  copied,
  onCopy,
  qrSettings,
  onChange,
  onReset,
  saveStatus,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: ShareTabProps) {
  const [scanState, setScanState] = useState<'checking' | 'ok' | 'warn' | 'unavailable'>('checking');

  const fullUrl = username.trim() ? pageUrl : process.env.NEXT_PUBLIC_SITE_URL || 'https://linkboost.bio';
  const initialChar = (displayName.trim() || username.trim() || 'L').replace(/^@/, '')[0] || 'L';

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (!active) return;
      setScanState('checking');
      verifyQrScannable(qrSettings, fullUrl, initialChar).then((ok) => {
        if (!active) return;
        if (ok === null) setScanState('unavailable');
        else setScanState(ok ? 'ok' : 'warn');
      });
    }, 260);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [qrSettings, fullUrl, initialChar]);

  function handleDownloadSvg() {
    const svg = buildQrSvgString(qrSettings, fullUrl, initialChar, { width: 600 });
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objectUrl;
    a.download = `${username || 'linkboost'}-qr.svg`;
    a.click();
    URL.revokeObjectURL(objectUrl);
  }

  function handleDownloadPng() {
    const size = 900;
    const svg = buildQrSvgString(qrSettings, fullUrl, initialChar, { width: size });
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, size, size);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const objectUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = `${username || 'linkboost'}-qr.png`;
        a.click();
        URL.revokeObjectURL(objectUrl);
      }, 'image/png');
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-text-primary tracking-tight">
            Share &amp; QR
          </h2>
          <p className="text-xs text-text-muted">
            Visitors tap share on your page and it flips 180° to this QR card.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-text-muted">
            {saveStatus === 'saving' ? 'Saving…' : 'Saved'}
          </span>
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            aria-label="Undo QR change"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface-card text-text-primary hover:border-border-default disabled:opacity-40"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 14 4 9l5-5" />
              <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            aria-label="Redo QR change"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface-card text-text-primary hover:border-border-default disabled:opacity-40"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 14 5-5-5-5" />
              <path d="M20 9H10a6 6 0 0 0 0 12h3" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-8 items-center rounded-lg border border-border-subtle bg-surface-card px-2.5 text-xs font-medium text-text-secondary hover:border-border-default hover:text-text-primary"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <ToggleRow
          label="Show share button on page"
          checked={qrSettings.showShareButton}
          onToggle={() => onChange({ showShareButton: !qrSettings.showShareButton })}
        />
        <ToggleRow
          label="Show download QR on share card"
          checked={qrSettings.showDownloadQr ?? true}
          onToggle={() => onChange({ showDownloadQr: !(qrSettings.showDownloadQr ?? true) })}
        />
      </div>

      <ShareLinkBar
        pageUrl={pageUrl}
        username={username}
        copied={copied}
        onCopy={onCopy}
        onDownloadPng={handleDownloadPng}
        onDownloadSvg={handleDownloadSvg}
      />

      <QrCustomizationSections
        qrSettings={qrSettings}
        fullUrl={fullUrl}
        initialChar={initialChar}
        scanState={scanState}
        onChange={onChange}
      />
    </div>
  );
}
