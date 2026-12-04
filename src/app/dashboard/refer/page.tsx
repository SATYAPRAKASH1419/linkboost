'use client';

import { useState } from 'react';
import {
  CheckIcon,
  CopyIcon,
  GiftIcon,
} from '@/components/dashboard/shell/DashboardIcons';

export default function ReferAndEarnPage() {
  const [copied, setCopied] = useState(false);
  const referralUrl = 'https://linkboost.bio/signup?ref=creator';

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-border-subtle bg-surface-card p-6">
        <div className="flex items-start gap-3 border-b border-border-subtle pb-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-muted text-brand">
            <GiftIcon className="w-4 h-4" />
          </span>
          <div>
            <h2 className="font-display text-lg font-semibold tracking-tight text-text-primary">
              Refer &amp; Earn
            </h2>
            <p className="mt-0.5 text-sm text-text-muted">
              Invite fellow creators to LinkBoost and earn rewards when they publish their page.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-border-subtle bg-surface-panel p-4">
          <p className="text-xs font-medium text-text-secondary">
            Your referral link
          </p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
            <code className="flex-1 truncate rounded-lg border border-border-subtle bg-surface-card px-3 py-2 font-mono text-xs text-text-primary">
              {referralUrl}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-brand px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-hover shrink-0"
            >
              {copied ? (
                <>
                  <CheckIcon className="w-3.5 h-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="w-3.5 h-3.5" />
                  <span>Copy Referral Link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
