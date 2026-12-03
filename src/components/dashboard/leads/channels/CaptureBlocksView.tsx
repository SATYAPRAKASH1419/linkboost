'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { FilterDropdown } from '../shared/FilterDropdown';
import type { CaptureBlockMetric, LeadRecord } from '../types';

const CAPTURE_TYPE_OPTIONS = [
  { value: 'all', label: 'All block types' },
  { value: 'pdf_display', label: 'Gated PDF' },
  { value: 'email_signup', label: 'Email Signup' },
  { value: 'contact_form', label: 'Contact Form' },
  { value: 'event', label: 'Event / RSVP' },
];

export function CaptureBlocksView({
  blocks,
  leads,
}: {
  blocks: CaptureBlockMetric[];
  leads: LeadRecord[];
}) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [expandedBlockId, setExpandedBlockId] = useState<string | null>(null);

  const filteredBlocks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return blocks.filter((b) => {
      if (typeFilter !== 'all' && b.kind !== typeFilter) return false;
      if (!query) return true;
      return (
        b.title.toLowerCase().includes(query) ||
        b.kindLabel.toLowerCase().includes(query)
      );
    });
  }, [blocks, search, typeFilter]);

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-border-subtle bg-surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search capture blocks..."
              aria-label="Search capture blocks"
              className="h-9 w-56 rounded-lg border border-border-default bg-surface-input px-3 text-xs text-text-primary placeholder:text-text-subtle focus:border-brand focus:outline-none"
            />
            <FilterDropdown
              label="Block Type"
              value={typeFilter}
              options={CAPTURE_TYPE_OPTIONS}
              onChange={setTypeFilter}
            />
          </div>

          <Link
            href="/dashboard/editor"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-3.5 text-xs font-medium text-white transition-colors hover:bg-brand-hover"
          >
            Open Page Studio
          </Link>
        </div>

        {filteredBlocks.length > 0 ? (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {filteredBlocks.map((block) => {
              const isExpanded = expandedBlockId === block.id;
              const matchingLeads = leads.filter(
                (l) =>
                  l.blockKind === block.kind || l.blockTitle === block.title,
              );

              return (
                <div
                  key={block.id}
                  className="rounded-xl border border-border-subtle bg-surface-panel/40 p-4 transition-colors hover:border-border-default"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="inline-flex rounded-md bg-surface-card px-2 py-0.5 text-[11px] font-medium text-text-muted border border-border-subtle">
                        {block.kindLabel}
                      </span>
                      <h3 className="mt-2 truncate font-display text-sm font-semibold text-text-primary">
                        {block.title}
                      </h3>
                    </div>

                    <div className="text-right font-mono tabular-nums">
                      <p className="text-lg font-semibold text-text-primary">
                        {block.leadsCount}
                      </p>
                      <p className="text-[11px] text-text-muted">leads</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3 text-xs">
                    <div className="flex items-center gap-3 text-text-muted">
                      <span>
                        Conv:{' '}
                        <strong className="font-mono text-text-primary">
                          {block.conversionRate}%
                        </strong>
                      </span>
                      {block.topSourceTag && (
                        <span>
                          Top:{' '}
                          <code className="font-mono text-text-primary">
                            ?src={block.topSourceTag}
                          </code>
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedBlockId(isExpanded ? null : block.id)
                      }
                      className="font-medium text-brand hover:underline"
                    >
                      {isExpanded ? 'Hide submissions' : 'View submissions'}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-3 rounded-lg border border-border-subtle bg-surface-card p-3">
                      {matchingLeads.length > 0 ? (
                        <div className="divide-y divide-border-subtle">
                          {matchingLeads.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-2 py-2 first:pt-0 last:pb-0 text-xs"
                            >
                              <div className="min-w-0">
                                <p className="truncate font-medium text-text-primary">
                                  {item.name || item.email}
                                </p>
                                <p className="truncate font-mono text-[11px] text-text-muted">
                                  {item.email}
                                </p>
                              </div>
                              <code className="shrink-0 rounded bg-surface-panel px-1.5 py-0.5 font-mono text-[10px] text-text-secondary">
                                ?src={item.sourceTag}
                              </code>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="py-2 text-center text-xs text-text-muted">
                          No submissions recorded for this block yet.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 rounded-lg border border-dashed border-border-default bg-surface-panel p-8 text-center">
            <p className="text-sm font-medium text-text-primary">
              No capture blocks active on your page
            </p>
            <p className="mx-auto mt-1 max-w-md text-xs text-text-muted">
              Add a Gated PDF, Email Signup, Contact Form, or Event block in Page Studio to see per-block conversion rates here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
