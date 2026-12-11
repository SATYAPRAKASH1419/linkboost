import {
  RESPONSE_BLOCK_REGISTRY,
  formatResponseKindLabel,
  isResponseBlockKind,
} from "@/features/leads/constants";
import type { CaptureBlockMetric, LeadRecord } from "./types";

export {
  formatResponseKindLabel as formatCaptureKindLabel,
  isResponseBlockKind as isCaptureBlockKind,
};

const ALL_SAMPLE_LEADS: LeadRecord[] = [
  {
    id: "l-1",
    name: "Aarav Mehta",
    email: "aarav.mehta@gmail.com",
    phone: "+91 98201 44120",
    consented: true,
    status: "new",
    capturedAt: "Nov 30, 2026",
    blockTitle: "Creator Notion OS Template",
    blockKind: "digital_product",
    sourceTag: "ig-reel",
    city: "Bengaluru",
    country: "IN",
    response: {
      summary: "Purchased Creator Notion OS Template (Ã¢â€šÂ¹999)",
      fields: [
        { label: "Item", value: "Creator Notion OS Template" },
        { label: "Amount", value: "Ã¢â€šÂ¹999" },
        { label: "Delivery", value: "Instant download link sent" },
      ],
    },
  },
  {
    id: "l-2",
    name: "Priya Nair",
    email: "priya.nair@outlook.com",
    consented: true,
    status: "reviewed",
    capturedAt: "Nov 29, 2026",
    blockTitle: "Short-Form Hooks Playbook (PDF)",
    blockKind: "pdf_display",
    sourceTag: "yt-video",
    city: "Mumbai",
    country: "IN",
    response: {
      summary: "Unlocked gated PDF resource",
      fields: [
        { label: "Resource", value: "Short-Form Hooks Playbook (PDF)" },
        { label: "Newsletter opt-in", value: "Yes" },
      ],
    },
  },
  {
    id: "l-3",
    name: "Rohan Kapoor",
    email: "rohan@studioflow.in",
    phone: "+91 98112 77091",
    consented: true,
    status: "new",
    capturedAt: "Nov 28, 2026",
    blockTitle: "Brand Collab Inquiry",
    blockKind: "contact_form",
    sourceTag: "wa-dm",
    city: "Delhi NCR",
    country: "IN",
    response: {
      summary: "Inquiry: Q1 creator campaign for StudioFlow",
      fields: [
        { label: "Topic", value: "Sponsored Reel + YouTube Integration" },
        {
          label: "Message",
          value:
            "Hey! We are launching our creator workspace in Jan and would love to book a 60s integration + 2 IG stories. Let us know your rate card.",
        },
      ],
    },
  },
  {
    id: "l-4",
    name: "Maya Lin",
    email: "maya.lin@hey.com",
    consented: true,
    status: "replied",
    capturedAt: "Nov 27, 2026",
    blockTitle: "Weekly Creator Dispatch",
    blockKind: "email_signup",
    sourceTag: "x-post",
    city: "Singapore",
    country: "SG",
    response: {
      summary: "Subscribed to Weekly Creator Dispatch",
      fields: [{ label: "List", value: "Weekly Creator Dispatch" }],
    },
  },
  {
    id: "l-5",
    name: "Kabir Sharma",
    email: "kabir.s@gmail.com",
    phone: "+971 50 482 1190",
    consented: false,
    status: "new",
    capturedAt: "Nov 25, 2026",
    blockTitle: "1:1 Portfolio & Career Review",
    blockKind: "coaching",
    sourceTag: "ig-reel",
    city: "Dubai",
    country: "AE",
    response: {
      summary: "Booked 45-min 1:1 session Ã‚Â· Dec 10, 4:00 PM IST",
      fields: [
        { label: "Slot", value: "Thu, Dec 10 Ã‚Â· 4:00 PM IST (45 min)" },
        {
          label: "Goal / Notes",
          value:
            "Looking for feedback on my design portfolio before senior product designer interviews.",
        },
      ],
    },
  },
  {
    id: "l-6",
    name: "Ananya Verma",
    email: "ananya.v@icloud.com",
    consented: true,
    status: "reviewed",
    capturedAt: "Nov 24, 2026",
    blockTitle: "Creator Meetup Bengaluru",
    blockKind: "event",
    sourceTag: "ig-reel",
    city: "Bengaluru",
    country: "IN",
    response: {
      summary: "RSVP Going Ã‚Â· 2 guests",
      fields: [
        { label: "RSVP", value: "Going" },
        { label: "Guests", value: "2" },
      ],
    },
  },
  {
    id: "l-7",
    name: "Devansh Joshi",
    email: "devansh@indiecraft.co",
    consented: true,
    status: "new",
    capturedAt: "Nov 22, 2026",
    blockTitle: "30-Min Discovery Call",
    blockKind: "calendly",
    sourceTag: "x-post",
    city: "Pune",
    country: "IN",
    response: {
      summary: "Scheduled Calendly slot Ã‚Â· Dec 12, 11:30 AM IST",
      fields: [
        { label: "Slot", value: "Sat, Dec 12 Ã‚Â· 11:30 AM IST" },
        { label: "Agenda", value: "Podcast guest appearance" },
      ],
    },
  },
  {
    id: "l-8",
    name: "Sana Qureshi",
    email: "sana.q@gmail.com",
    consented: true,
    status: "reviewed",
    capturedAt: "Nov 20, 2026",
    blockTitle: "Community Reviews",
    blockKind: "reviews",
    sourceTag: "yt-video",
    city: "Hyderabad",
    country: "IN",
    response: {
      summary: "5Ã¢Ëœâ€¦ Review submitted",
      fields: [
        { label: "Rating", value: "5 / 5 Ã¢Ëœâ€¦" },
        {
          label: "Review",
          value:
            "The hooks playbook doubled our reel retention in two weeks. Super actionable!",
        },
      ],
    },
  },
];

export function getSampleLeads(
  configuredBlocks: CaptureBlockMetric[],
  visualizeAll = false,
): LeadRecord[] {
  if (visualizeAll || configuredBlocks.length === 0) {
    return ALL_SAMPLE_LEADS;
  }

  const blockByKind = new Map<string, CaptureBlockMetric>();
  for (const b of configuredBlocks) {
    if (!blockByKind.has(b.kind)) {
      blockByKind.set(b.kind, b);
    }
  }

  const matched = ALL_SAMPLE_LEADS.filter((lead) =>
    blockByKind.has(lead.blockKind),
  ).map((lead) => {
    const target = blockByKind.get(lead.blockKind)!;
    return {
      ...lead,
      blockId: target.id,
      blockTitle: target.title,
    };
  });

  if (matched.length > 0) {
    return matched;
  }

  // Fallback: attach sample responses to the user's configured blocks so sample mode is always useful
  return configuredBlocks.slice(0, 4).map((block, idx) => {
    const template = ALL_SAMPLE_LEADS[idx % ALL_SAMPLE_LEADS.length];
    return {
      ...template,
      id: `l-live-${idx}`,
      blockId: block.id,
      blockTitle: block.title,
      blockKind: block.kind,
    };
  });
}

export function getSampleCaptureBlocks(
  configuredBlocks: CaptureBlockMetric[],
  visualizeAll = false,
): CaptureBlockMetric[] {
  const configuredWithMetrics = configuredBlocks.map((block, idx) => ({
    ...block,
    leadsCount: [142, 68, 29, 14][idx % 4],
    conversionRate: [34.2, 22.8, 18.5, 14.0][idx % 4],
    lastCapturedAt: idx === 0 ? "2 hours ago" : "Yesterday",
    topSourceTag: ["ig-reel", "yt-video", "wa-dm", "x-post"][idx % 4],
  }));

  if (!visualizeAll) {
    return configuredWithMetrics;
  }

  const existingKinds = new Set(configuredWithMetrics.map((b) => b.kind));
  const extraRegistryBlocks: CaptureBlockMetric[] =
    RESPONSE_BLOCK_REGISTRY.filter(
      (entry) => !existingKinds.has(entry.kind),
    ).map((entry, idx) => ({
      id: `demo-${entry.kind}`,
      title: `${entry.label} (Demo)`,
      kind: entry.kind,
      kindLabel: entry.label,
      category: entry.category,
      leadsCount: [48, 31, 19, 12, 9][idx % 5],
      conversionRate: [26.4, 19.2, 15.8, 11.4, 9.6][idx % 5],
      lastCapturedAt: idx === 0 ? "1 hour ago" : "3 days ago",
      topSourceTag: ["ig-reel", "yt-video", "wa-dm", "x-post"][idx % 4],
    }));

  return [...configuredWithMetrics, ...extraRegistryBlocks];
}

export function getAllStudioBlocksPreview(
  configuredBlocks: CaptureBlockMetric[],
): CaptureBlockMetric[] {
  const existingKinds = new Set(configuredBlocks.map((b) => b.kind));
  const extra = RESPONSE_BLOCK_REGISTRY.filter(
    (entry) => !existingKinds.has(entry.kind),
  ).map((entry) => ({
    id: `demo-${entry.kind}`,
    title: `${entry.label} (Demo)`,
    kind: entry.kind,
    kindLabel: entry.label,
    category: entry.category,
    leadsCount: 0,
    conversionRate: 0,
    lastCapturedAt: null,
    topSourceTag: null,
  }));
  return [...configuredBlocks, ...extra];
}
