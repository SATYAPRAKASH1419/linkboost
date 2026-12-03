'use client';

import { useState } from 'react';
import { exportLeadsCsv } from '../directory/LeadDirectoryView';
import type { LeadRecord } from '../types';

const SAMPLE_WEBHOOK_PAYLOAD = `{
  "event": "lead.captured",
  "block": { "kind": "pdf_display", "title": "Short-Form Hooks Playbook" },
  "lead": { "email": "creator@example.com", "consented": true },
  "attribution": { "src": "ig-reel", "city": "Bengaluru", "country": "IN" }
}`;

export function ExportWebhooksView({ leads }: { leads: LeadRecord[] }) {
  const [webhookUrl, setWebhookUrl] = useState('');
  const [savedUrl, setSavedUrl] = useState<string | null>(null);

  function handleSaveWebhook(e: React.FormEvent) {
    e.preventDefault();
    if (!webhookUrl.trim()) return;
    setSavedUrl(webhookUrl.trim());
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* 1-Click Direct Exports */}
      <section className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6 lg:col-span-5 space-y-4">
        <div className="border-b border-border-subtle pb-4">
          <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
            Instant CSV Exports
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Own your audience list with zero lock-in. Export segmented CSVs anytime.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-surface-panel/50 p-3.5">
            <div>
              <p className="text-xs font-semibold text-text-primary">
                Full Lead Directory
              </p>
              <p className="text-[11px] text-text-muted">
                All emails, phones, blocks &amp; ?src= tags
              </p>
            </div>
            <button
              type="button"
              disabled={leads.length === 0}
              onClick={() => exportLeadsCsv(leads, 'linkboost-all-leads.csv')}
              className="h-8 shrink-0 rounded-lg border border-border-default bg-surface-card px-3 text-xs font-medium text-text-primary hover:bg-surface-panel disabled:opacity-45"
            >
              Export ({leads.length})
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-surface-panel/50 p-3.5">
            <div>
              <p className="text-xs font-semibold text-text-primary">
                Consented Email List
              </p>
              <p className="text-[11px] text-text-muted">
                Opted-in subscribers for newsletters
              </p>
            </div>
            <button
              type="button"
              disabled={leads.filter((l) => l.consented).length === 0}
              onClick={() =>
                exportLeadsCsv(
                  leads.filter((l) => l.consented),
                  'linkboost-subscribers.csv',
                )
              }
              className="h-8 shrink-0 rounded-lg border border-border-default bg-surface-card px-3 text-xs font-medium text-text-primary hover:bg-surface-panel disabled:opacity-45"
            >
              Export ({leads.filter((l) => l.consented).length})
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-surface-panel/50 p-3.5">
            <div>
              <p className="text-xs font-semibold text-text-primary">
                WhatsApp / Phone Contacts
              </p>
              <p className="text-[11px] text-text-muted">
                Leads who shared a phone number
              </p>
            </div>
            <button
              type="button"
              disabled={leads.filter((l) => Boolean(l.phone)).length === 0}
              onClick={() =>
                exportLeadsCsv(
                  leads.filter((l) => Boolean(l.phone)),
                  'linkboost-whatsapp-leads.csv',
                )
              }
              className="h-8 shrink-0 rounded-lg border border-border-default bg-surface-card px-3 text-xs font-medium text-text-primary hover:bg-surface-panel disabled:opacity-45"
            >
              Export ({leads.filter((l) => Boolean(l.phone)).length})
            </button>
          </div>
        </div>
      </section>

      {/* LinkBoost Webhook Automations */}
      <section className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6 lg:col-span-7 space-y-4">
        <div className="border-b border-border-subtle pb-4">
          <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
            Real-Time Lead Webhook
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Forward new Gated PDF unlocks, Email Signups, and Contact Form leads to Make, Zapier, n8n, or your own endpoint.
          </p>
        </div>

        <form onSubmit={handleSaveWebhook} className="flex flex-wrap gap-2.5">
          <input
            type="url"
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            placeholder="https://hooks.zapier.com/hooks/catch/..."
            aria-label="Webhook endpoint URL"
            className="h-9 min-w-[220px] flex-1 rounded-lg border border-border-default bg-surface-input px-3 font-mono text-xs text-text-primary placeholder:text-text-subtle focus:border-brand focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-4 text-xs font-medium text-white transition-colors hover:bg-brand-hover"
          >
            Save Endpoint
          </button>
        </form>

        {savedUrl && (
          <p className="text-xs text-emerald-700">
            Endpoint staged: <code className="font-mono">{savedUrl}</code>
          </p>
        )}

        <div>
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            JSON Event Payload
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border-subtle bg-surface-panel p-3.5 font-mono text-[11px] leading-relaxed text-text-secondary">
            {SAMPLE_WEBHOOK_PAYLOAD}
          </pre>
        </div>
      </section>
    </div>
  );
}
