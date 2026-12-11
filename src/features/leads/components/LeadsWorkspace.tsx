"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { LeadReviewStatus } from "@/features/leads/constants";
import { LeadDirectoryView } from "./LeadDirectoryView";
import { CaptureBlocksView } from "./CaptureBlocksView";
import { ExportWebhooksView } from "./ExportWebhooksView";
import { LeadReviewDrawer } from "./LeadReviewDrawer";
import {
  getAllStudioBlocksPreview,
  getSampleCaptureBlocks,
  getSampleLeads,
} from "@/features/leads/sampleData";
import type {
  AudienceTab,
  CaptureBlockMetric,
  LeadRecord,
} from "@/features/leads/types";

const IS_DEV = process.env.NODE_ENV !== "production";

const TAB_ITEMS: { id: AudienceTab; label: string; href: string }[] = [
  { id: "directory", label: "Lead Directory", href: "/dashboard/leads" },
  {
    id: "channels",
    label: "Capture Blocks",
    href: "/dashboard/leads?tab=channels",
  },
  {
    id: "automations",
    label: "CSV Exports",
    href: "/dashboard/leads?tab=automations",
  },
];

const TAB_HEADINGS: Record<AudienceTab, { title: string; subtitle: string }> = {
  directory: {
    title: "Lead Directory",
    subtitle:
      "Review responses from your active Studio blocks with ?src= attribution.",
  },
  channels: {
    title: "Capture Blocks",
    subtitle:
      "Conversion performance across the response blocks active on your live page.",
  },
  automations: {
    title: "CSV Exports",
    subtitle: "Download segmented CSV lists from your captured audience.",
  },
};

export function LeadsWorkspace({
  configuredBlocks,
}: {
  configuredBlocks: CaptureBlockMetric[];
}) {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  const activeTab: AudienceTab =
    tabParam === "channels"
      ? "channels"
      : tabParam === "automations"
        ? "automations"
        : "directory";

  const [sampleMode, setSampleMode] = useState(false);
  const [visualizeAll, setVisualizeAll] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [statusMap, setStatusMap] = useState<Record<string, LeadReviewStatus>>(
    {},
  );

  const showAllBlocks = IS_DEV && visualizeAll;

  const leads = useMemo(() => {
    if (!sampleMode) return [];
    return getSampleLeads(configuredBlocks, showAllBlocks).map((lead) => ({
      ...lead,
      status: statusMap[lead.id] ?? lead.status,
    }));
  }, [sampleMode, configuredBlocks, showAllBlocks, statusMap]);

  const blocks = useMemo(() => {
    if (sampleMode) {
      return getSampleCaptureBlocks(configuredBlocks, showAllBlocks);
    }
    return showAllBlocks
      ? getAllStudioBlocksPreview(configuredBlocks)
      : configuredBlocks;
  }, [sampleMode, configuredBlocks, showAllBlocks]);

  const selectedLead: LeadRecord | null = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? null,
    [leads, selectedLeadId],
  );

  function handleStatusChange(leadId: string, status: LeadReviewStatus) {
    setStatusMap((prev) => ({ ...prev, [leadId]: status }));
  }

  const heading = TAB_HEADINGS[activeTab];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-xl font-semibold tracking-tight text-text-primary">
            {heading.title}
          </h1>
          <p className="mt-0.5 text-xs text-text-muted">{heading.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {IS_DEV && (
            <label className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface-card px-3 py-1.5 text-xs font-medium text-text-secondary hover:border-border-default cursor-pointer select-none">
              <input
                type="checkbox"
                checked={visualizeAll}
                onChange={(e) => setVisualizeAll(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-rose-600 cursor-pointer"
              />
              <span>Visualize all blocks</span>
            </label>
          )}

          <button
            type="button"
            onClick={() => setSampleMode((prev) => !prev)}
            aria-pressed={sampleMode}
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              sampleMode
                ? "border-brand/40 bg-brand-muted text-brand"
                : "border-border-subtle bg-surface-card text-text-secondary hover:border-border-default hover:text-text-primary"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                sampleMode ? "bg-brand" : "bg-text-subtle"
              }`}
            />
            {sampleMode ? "Viewing sample data" : "Preview sample data"}
          </button>
        </div>
      </div>

      {/* Inline Sub-Tab Strip */}
      <nav
        aria-label="Audience sections"
        className="inline-flex max-w-full overflow-x-auto no-scrollbar rounded-xl border border-border-subtle bg-surface-panel p-1 gap-1"
      >
        {TAB_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                active
                  ? "bg-surface-card text-text-primary shadow-2xs"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {activeTab === "directory" && (
        <LeadDirectoryView
          leads={leads}
          visibleBlocks={blocks}
          onSelectLead={(lead) => setSelectedLeadId(lead.id)}
        />
      )}
      {activeTab === "channels" && (
        <CaptureBlocksView
          blocks={blocks}
          leads={leads}
          onSelectLead={(lead) => setSelectedLeadId(lead.id)}
        />
      )}
      {activeTab === "automations" && <ExportWebhooksView leads={leads} />}

      <LeadReviewDrawer
        lead={selectedLead}
        onClose={() => setSelectedLeadId(null)}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}
