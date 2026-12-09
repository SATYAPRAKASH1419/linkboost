import type { BlockKind } from "@/components/dashboard/editor/types";

export type ResponseBlockKind = Extract<
  BlockKind,
  | "pdf_display"
  | "email_signup"
  | "contact_form"
  | "event"
  | "digital_product"
  | "coaching"
  | "course"
  | "bundle"
  | "calendly"
  | "reviews"
  | "messaging"
  | "tour_dates"
>;

export type ResponseBlockCategory =
  "Lead Capture" | "Commerce & Bookings" | "Events & Feedback";

export interface ResponseBlockMeta {
  kind: ResponseBlockKind;
  label: string;
  category: ResponseBlockCategory;
}

export const RESPONSE_BLOCK_REGISTRY: readonly ResponseBlockMeta[] = [
  { kind: "pdf_display", label: "Gated PDF", category: "Lead Capture" },
  { kind: "email_signup", label: "Email Signup", category: "Lead Capture" },
  { kind: "contact_form", label: "Contact Form", category: "Lead Capture" },
  { kind: "messaging", label: "Direct Message", category: "Lead Capture" },
  {
    kind: "calendly",
    label: "Calendly Booking",
    category: "Commerce & Bookings",
  },
  { kind: "coaching", label: "1:1 Coaching", category: "Commerce & Bookings" },
  {
    kind: "digital_product",
    label: "Digital Product",
    category: "Commerce & Bookings",
  },
  { kind: "course", label: "Course", category: "Commerce & Bookings" },
  { kind: "bundle", label: "Bundle", category: "Commerce & Bookings" },
  { kind: "event", label: "Event / RSVP", category: "Events & Feedback" },
  { kind: "tour_dates", label: "Tour Dates", category: "Events & Feedback" },
  { kind: "reviews", label: "Reviews", category: "Events & Feedback" },
];

const RESPONSE_KIND_MAP = new Map<string, ResponseBlockMeta>(
  RESPONSE_BLOCK_REGISTRY.map((item) => [item.kind, item]),
);

export function isResponseBlockKind(
  kind: string | undefined,
): kind is ResponseBlockKind {
  return Boolean(kind && RESPONSE_KIND_MAP.has(kind));
}

export function getResponseBlockMeta(
  kind: string,
): ResponseBlockMeta | undefined {
  return RESPONSE_KIND_MAP.get(kind);
}

export function formatResponseKindLabel(kind: string): string {
  return RESPONSE_KIND_MAP.get(kind)?.label ?? kind.replace(/_/g, " ");
}

export type LeadReviewStatus = "new" | "reviewed" | "replied";

export const LEAD_STATUS_META: Record<
  LeadReviewStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: "New",
    badgeClass: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
  },
  reviewed: {
    label: "Reviewed",
    badgeClass: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
  },
  replied: {
    label: "Replied",
    badgeClass: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
  },
};
