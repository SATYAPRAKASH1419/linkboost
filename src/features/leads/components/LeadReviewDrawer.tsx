"use client";

import { Check, Copy, Mail, MapPin, MessageSquare, X } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import {
  LEAD_STATUS_META,
  formatResponseKindLabel,
  type LeadReviewStatus,
} from "@/features/leads/constants";
import type { LeadRecord } from "@/features/leads/types";

interface LeadReviewDrawerProps {
  lead: LeadRecord | null;
  onClose: () => void;
  onStatusChange: (leadId: string, status: LeadReviewStatus) => void;
}

const STATUS_ORDER: LeadReviewStatus[] = ["new", "reviewed", "replied"];

export function LeadReviewDrawer({
  lead,
  onClose,
  onStatusChange,
}: LeadReviewDrawerProps) {
  const { copied: copiedEmail, copy } = useCopyToClipboard(1600);

  if (!lead) return null;

  function copyEmail(email: string) {
    void copy(email);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Review response from ${lead.name || lead.email}`}
    >
      <div
        className="w-full max-w-md h-full bg-surface-card border-l border-border-subtle shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-border-subtle flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex rounded-md border border-border-subtle bg-surface-panel px-2 py-0.5 text-[11px] font-medium text-text-muted">
              {formatResponseKindLabel(lead.blockKind)}
            </span>
            <h2 className="mt-2 font-display text-base font-semibold text-text-primary truncate">
              {lead.name || lead.email}
            </h2>
            <p className="text-xs text-text-muted truncate">
              {lead.blockTitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close review drawer"
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-panel cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Review Status Selector */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">
              Review status
            </p>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-surface-panel border border-border-subtle">
              {STATUS_ORDER.map((status) => {
                const active = lead.status === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onStatusChange(lead.id, status)}
                    className={`py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#161514] dark:bg-white text-white dark:text-[#161514] shadow-2xs"
                        : "text-text-muted hover:text-text-primary"
                    }`}
                  >
                    {LEAD_STATUS_META[status].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Block Response Payload */}
          <div className="rounded-xl border border-border-subtle bg-surface-panel/60 p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-text-primary">
              <MessageSquare className="w-3.5 h-3.5 text-brand" />
              <span>Submitted response</span>
            </div>

            {lead.response ? (
              <>
                <p className="text-xs font-medium text-text-primary">
                  {lead.response.summary}
                </p>
                <dl className="space-y-2.5 pt-2 border-t border-border-subtle">
                  {lead.response.fields.map((field) => (
                    <div key={field.label}>
                      <dt className="text-[11px] font-medium text-text-muted">
                        {field.label}
                      </dt>
                      <dd className="mt-0.5 text-xs text-text-primary whitespace-pre-wrap leading-relaxed">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <p className="text-xs text-text-muted">
                Submitted via {lead.blockTitle}.
              </p>
            )}
          </div>

          {/* Contact & Attribution */}
          <div className="rounded-xl border border-border-subtle bg-surface-card p-4 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Contact &amp; Attribution
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-text-muted">Email</span>
                <button
                  type="button"
                  onClick={() => copyEmail(lead.email)}
                  className="inline-flex items-center gap-1.5 font-mono text-text-primary hover:text-brand cursor-pointer"
                >
                  <span>{lead.email}</span>
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-text-muted" />
                  )}
                </button>
              </div>
              {lead.phone && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-muted">Phone / WhatsApp</span>
                  <span className="font-mono text-text-primary">
                    {lead.phone}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="text-text-muted">Source Tag</span>
                <code className="rounded bg-surface-panel px-2 py-0.5 font-mono text-[11px] text-text-primary">
                  ?src={lead.sourceTag}
                </code>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-text-muted">Location</span>
                <span className="inline-flex items-center gap-1 text-text-secondary">
                  <MapPin className="w-3 h-3 text-text-muted" />
                  {lead.city}, {lead.country}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-text-muted">Captured</span>
                <span className="text-text-secondary tabular-nums">
                  {lead.capturedAt}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-text-muted">Consent</span>
                <span
                  className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    lead.consented
                      ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                      : "bg-surface-panel text-text-muted"
                  }`}
                >
                  {lead.consented ? "Opted in" : "Transactional"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-border-subtle flex items-center gap-2">
          <a
            href={`mailto:${lead.email}`}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#161514] dark:bg-white px-4 text-xs font-semibold text-white dark:text-[#161514] transition-colors hover:bg-rose-600 dark:hover:bg-rose-500 dark:hover:text-white"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Reply via Email</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 items-center justify-center rounded-xl border border-border-default bg-surface-panel px-4 text-xs font-medium text-text-primary hover:bg-surface-subtle cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
