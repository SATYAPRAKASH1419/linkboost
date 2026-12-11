"use client";

import { exportLeadsCsv } from "./LeadDirectoryView";
import type { LeadRecord } from "@/features/leads/types";

export function ExportWebhooksView({ leads }: { leads: LeadRecord[] }) {
  const consentedLeads = leads.filter((l) => l.consented);
  const phoneLeads = leads.filter((l) => Boolean(l.phone));

  return (
    <section className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6 space-y-4 max-w-2xl">
      <div className="border-b border-border-subtle pb-4">
        <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
          Instant CSV Exports
        </h2>
        <p className="mt-0.5 text-xs text-text-muted">
          Own your audience list with zero lock-in. Export segmented CSVs
          anytime.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-surface-panel/50 p-3.5">
          <div>
            <p className="text-xs font-semibold text-text-primary">
              Full Lead Directory
            </p>
            <p className="text-[11px] text-text-muted">
              All emails, phones, blocks, responses &amp; ?src= tags
            </p>
          </div>
          <button
            type="button"
            disabled={leads.length === 0}
            onClick={() => exportLeadsCsv(leads, "crowdup-all-leads.csv")}
            className="h-8 shrink-0 rounded-lg border border-border-default bg-surface-card px-3 text-xs font-medium text-text-primary hover:bg-surface-panel disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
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
            disabled={consentedLeads.length === 0}
            onClick={() =>
              exportLeadsCsv(consentedLeads, "crowdup-subscribers.csv")
            }
            className="h-8 shrink-0 rounded-lg border border-border-default bg-surface-card px-3 text-xs font-medium text-text-primary hover:bg-surface-panel disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            Export ({consentedLeads.length})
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
            disabled={phoneLeads.length === 0}
            onClick={() =>
              exportLeadsCsv(phoneLeads, "crowdup-whatsapp-leads.csv")
            }
            className="h-8 shrink-0 rounded-lg border border-border-default bg-surface-card px-3 text-xs font-medium text-text-primary hover:bg-surface-panel disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            Export ({phoneLeads.length})
          </button>
        </div>
      </div>
    </section>
  );
}
