'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { FilterDropdown } from '../shared/FilterDropdown';
import { formatCaptureKindLabel } from '../sampleData';
import type { LeadRecord } from '../types';

const BLOCK_TYPE_OPTIONS = [
  { value: 'all', label: 'All blocks' },
  { value: 'pdf_display', label: 'Gated PDF' },
  { value: 'email_signup', label: 'Email Signup' },
  { value: 'contact_form', label: 'Contact Form' },
  { value: 'digital_product', label: 'Digital Product' },
  { value: 'coaching', label: '1:1 Coaching' },
];

const SOURCE_TAG_OPTIONS = [
  { value: 'all', label: 'All sources' },
  { value: 'ig-reel', label: '?src=ig-reel' },
  { value: 'yt-video', label: '?src=yt-video' },
  { value: 'wa-dm', label: '?src=wa-dm' },
  { value: 'x-post', label: '?src=x-post' },
];

export function exportLeadsCsv(leads: LeadRecord[], filename = 'linkboost-leads.csv') {
  const header = ['Name', 'Email', 'WhatsApp / Phone', 'Capture Block', 'Block Type', 'Source Tag', 'Consent', 'Location', 'Captured On'];
  const rows = leads.map((l) => [
    l.name ?? '',
    l.email,
    l.phone ?? '',
    l.blockTitle,
    formatCaptureKindLabel(l.blockKind),
    `?src=${l.sourceTag}`,
    l.consented ? 'Opted in' : 'Transactional',
    `${l.city}, ${l.country}`,
    l.capturedAt,
  ]);

  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function LeadDirectoryView({ leads }: { leads: LeadRecord[] }) {
  const [search, setSearch] = useState('');
  const [blockFilter, setBlockFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLowerCase();
    return leads.filter((lead) => {
      if (blockFilter !== 'all' && lead.blockKind !== blockFilter) return false;
      if (sourceFilter !== 'all' && lead.sourceTag !== sourceFilter) return false;
      if (!query) return true;
      return (
        lead.email.toLowerCase().includes(query) ||
        (lead.name?.toLowerCase().includes(query) ?? false) ||
        lead.blockTitle.toLowerCase().includes(query) ||
        lead.city.toLowerCase().includes(query)
      );
    });
  }, [leads, search, blockFilter, sourceFilter]);

  const phoneCount = leads.filter((l) => Boolean(l.phone)).length;
  const consentedCount = leads.filter((l) => l.consented).length;

  const topSource = useMemo(() => {
    if (leads.length === 0) return '—';
    const counts = new Map<string, number>();
    for (const l of leads) {
      counts.set(l.sourceTag, (counts.get(l.sourceTag) ?? 0) + 1);
    }
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    return sorted[0] ? `?src=${sorted[0][0]}` : '—';
  }, [leads]);

  return (
    <div className="space-y-6">
      {/* LinkBoost 4-Card Lead Pulse */}
      <section className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Total Leads
          </p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
            {leads.length}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Across all capture blocks
          </p>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Consented Emails
          </p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
            {consentedCount}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Ready for email updates
          </p>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            WhatsApp / Phone
          </p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
            {phoneCount}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Optional phone captures
          </p>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Top Lead Source
          </p>
          <p className="mt-2 font-mono text-xl font-semibold tracking-tight text-text-primary">
            {topSource}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Highest-converting tag
          </p>
        </div>
      </section>

      {/* Directory Table */}
      <section className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search email, name, or block..."
              aria-label="Search leads"
              className="h-9 w-56 rounded-lg border border-border-default bg-surface-input px-3 text-xs text-text-primary placeholder:text-text-subtle focus:border-brand focus:outline-none sm:w-64"
            />
            <FilterDropdown
              label="Block"
              value={blockFilter}
              options={BLOCK_TYPE_OPTIONS}
              onChange={setBlockFilter}
            />
            <FilterDropdown
              label="Source"
              value={sourceFilter}
              options={SOURCE_TAG_OPTIONS}
              onChange={setSourceFilter}
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              disabled={filteredLeads.length === 0}
              onClick={() => exportLeadsCsv(filteredLeads)}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-border-default bg-surface-card px-3.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-panel disabled:cursor-not-allowed disabled:opacity-45"
            >
              Download CSV
            </button>
            <Link
              href="/dashboard/editor"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-3.5 text-xs font-medium text-white transition-colors hover:bg-brand-hover"
            >
              Add Lead Block
            </Link>
          </div>
        </div>

        {filteredLeads.length > 0 ? (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-y border-border-subtle bg-surface-panel/60 text-[11px] uppercase tracking-wider text-text-muted">
                  <th className="px-3 py-2.5 font-medium">Lead</th>
                  <th className="px-3 py-2.5 font-medium">Capture Block</th>
                  <th className="px-3 py-2.5 font-medium">Source Tag</th>
                  <th className="px-3 py-2.5 font-medium">Consent</th>
                  <th className="px-3 py-2.5 text-right font-medium">Captured</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-surface-panel/40">
                    <td className="px-3 py-3">
                      <p className="font-medium text-text-primary">
                        {lead.name || lead.email}
                      </p>
                      <p className="font-mono text-[11px] text-text-muted">
                        {lead.email}
                        {lead.phone ? ` · ${lead.phone}` : ''}
                      </p>
                    </td>
                    <td className="px-3 py-3">
                      <p className="font-medium text-text-primary">
                        {lead.blockTitle}
                      </p>
                      <p className="text-[11px] text-text-muted">
                        {formatCaptureKindLabel(lead.blockKind)}
                      </p>
                    </td>
                    <td className="px-3 py-3">
                      <code className="rounded bg-surface-panel px-2 py-0.5 font-mono text-[11px] text-text-primary">
                        ?src={lead.sourceTag}
                      </code>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          lead.consented
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-surface-panel text-text-muted'
                        }`}
                      >
                        {lead.consented ? 'Opted in' : 'Transactional'}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <p className="text-text-secondary tabular-nums">
                        {lead.capturedAt}
                      </p>
                      <p className="text-[11px] text-text-muted">
                        {lead.city}, {lead.country}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-6 rounded-lg border border-dashed border-border-default bg-surface-panel p-8 text-center">
            <p className="text-sm font-medium text-text-primary">
              {leads.length === 0
                ? 'No leads captured yet'
                : 'No leads match your current filters'}
            </p>
            <p className="mx-auto mt-1 max-w-md text-xs text-text-muted">
              {leads.length === 0
                ? 'Publish a Gated PDF, Email Signup, or Contact Form in Page Studio to collect emails and WhatsApp numbers with ?src= source tags.'
                : 'Clear your search or dropdown filters to view all captured leads.'}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
