'use client';

import Link from 'next/link';
import { CheckIcon, CopyIcon } from '@/components/dashboard/shell/DashboardIcons';

interface ShareLinkBarProps {
  pageUrl: string;
  username: string;
  copied: boolean;
  onCopy: () => void;
  onDownloadPng: () => void;
  onDownloadSvg: () => void;
}

export function ShareLinkBar({
  pageUrl,
  username,
  copied,
  onCopy,
  onDownloadPng,
  onDownloadSvg,
}: ShareLinkBarProps) {
  return (
    <div className="rounded-2xl border border-border-subtle bg-surface-panel p-4 space-y-3">
      <p className="text-xs font-medium text-text-secondary">Your public page link</p>
      <div className="flex flex-wrap items-center gap-2">
        <code className="flex-1 min-w-[180px] truncate rounded-lg border border-border-subtle bg-surface-card px-3 py-2 font-mono text-xs text-text-primary">
          {pageUrl}
        </code>
        {username && (
          <Link
            href={`/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-card px-3 text-xs font-semibold text-text-primary hover:border-border-default transition-colors"
          >
            <span>Open</span>
            <svg className="w-3 h-3 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </Link>
        )}
        <button
          type="button"
          onClick={onCopy}
          disabled={!username}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-xs font-semibold text-white hover:bg-ink-soft disabled:opacity-50"
        >
          {copied ? (
            <>
              <CheckIcon className="w-3.5 h-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <CopyIcon className="w-3.5 h-3.5" />
              <span>Copy URL</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={onDownloadPng}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-card px-3 text-xs font-semibold text-text-primary hover:border-border-default transition-colors"
        >
          Download PNG
        </button>
        <button
          type="button"
          onClick={onDownloadSvg}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-card px-3 text-xs font-semibold text-text-primary hover:border-border-default transition-colors"
        >
          Download SVG
        </button>
      </div>
    </div>
  );
}
