import { ROUTES } from "./routes";
import type { BlockKind } from "@/features/editor/types";

export const SITE_DOMAIN = "crowdup.bio";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || `https://${SITE_DOMAIN}`;

export const SITE_EMAILS = {
  hello: `hello@${SITE_DOMAIN}`,
  support: `support@${SITE_DOMAIN}`,
  partners: `partners@${SITE_DOMAIN}`,
  press: `press@${SITE_DOMAIN}`,
} as const;

export const CONTACT_EMAILS = {
  general: SITE_EMAILS.hello,
  support: SITE_EMAILS.support,
  partnerships: SITE_EMAILS.partners,
  press: SITE_EMAILS.press,
} as const;

export type ContactTopic = keyof typeof CONTACT_EMAILS;

export function getPublicProfileUrl(username: string, origin?: string): string {
  const clean = username.trim().replace(/^@+/, "");
  const base = (origin || SITE_URL).replace(/\/+$/, "");
  return clean ? `${base}/${clean}` : base;
}

export const STORAGE_KEYS = {
  theme: "crowdup-theme",
  pageConfig: (username: string) => `crowdup:page-config:${username}`,
  headerBio: (username: string) => `crowdup:header-bio:${username}`,
  announcement: (username: string) => `crowdup:announcement:${username}`,
  qr: (username: string) => `crowdup:qr:${username}`,
  notifications: (username: string) => `crowdup:notifications:${username}`,
} as const;

export type DashboardIconName =
  "home" | "page" | "leads" | "analytics" | "settings";

export interface DashboardSubNavItem {
  id: string;
  label: string;
  href: string;
}

export interface DashboardNavItem {
  id: string;
  label: string;
  href: string;
  icon: DashboardIconName;
  children?: DashboardSubNavItem[];
}

export const DASHBOARD_NAV: DashboardNavItem[] = [
  {
    id: "home",
    label: "Overview",
    href: ROUTES.dashboard.root,
    icon: "home",
  },
  {
    id: "page",
    label: "Page Studio",
    href: ROUTES.dashboard.editor,
    icon: "page",
  },
  {
    id: "leads",
    label: "Audience",
    href: ROUTES.dashboard.leads,
    icon: "leads",
    children: [
      {
        id: "directory",
        label: "Lead Directory",
        href: ROUTES.dashboard.leads,
      },
      {
        id: "channels",
        label: "Capture Blocks",
        href: ROUTES.dashboard.leadsChannels,
      },
      {
        id: "automations",
        label: "Export & Webhooks",
        href: ROUTES.dashboard.leadsAutomations,
      },
    ],
  },
  {
    id: "analytics",
    label: "Insights",
    href: ROUTES.dashboard.analytics,
    icon: "analytics",
    children: [
      {
        id: "growth-analytics",
        label: "Growth Analytics",
        href: ROUTES.dashboard.analytics,
      },
      {
        id: "profile-analytics",
        label: "Profile Analytics",
        href: ROUTES.dashboard.analyticsProfile,
      },
    ],
  },
  {
    id: "settings",
    label: "Workspace",
    href: ROUTES.dashboard.settings.root,
    icon: "settings",
    children: [
      {
        id: "account",
        label: "Account",
        href: ROUTES.dashboard.settings.account,
      },
      {
        id: "billing",
        label: "Billing & Plan",
        href: ROUTES.dashboard.settings.billing,
      },
      {
        id: "payments",
        label: "Payments",
        href: ROUTES.dashboard.settings.payments,
      },
      {
        id: "integrations",
        label: "Tracking & Pixels",
        href: ROUTES.dashboard.settings.integrations,
      },
      {
        id: "files",
        label: "File Manager",
        href: ROUTES.dashboard.settings.files,
      },
      {
        id: "support",
        label: "Help & Support",
        href: ROUTES.dashboard.settings.support,
      },
    ],
  },
];

export const STUDIO_LIMITS = {
  defaultZoom: 0.95,
  minZoom: 0.5,
  maxZoom: 1.15,
  zoomStep: 0.1,
  defaultInspectorWidth: 400,
  minInspectorWidth: 340,
  inspectorKeyStep: 16,
  clipboardFeedbackMs: 1800,
  publishResetMs: 2500,
  publishErrorResetMs: 3000,
} as const;

export const SOURCE_PRESETS = [
  { label: "Instagram", tag: "ig-reel" },
  { label: "YouTube", tag: "yt-video" },
  { label: "WhatsApp", tag: "wa-dm" },
  { label: "X", tag: "x-post" },
] as const;

export const RANGE_METRICS: Record<
  "7d" | "30d",
  { views: string; clicks: string; ctr: string; leads: string }
> = {
  "7d": { views: "0", clicks: "0", ctr: "0%", leads: "0" },
  "30d": { views: "0", clicks: "0", ctr: "0%", leads: "0" },
};

export interface ReferralTier {
  id: string;
  target: number;
  title: string;
  reward: string;
}

export interface ReferralActivityItem {
  id: string;
  name: string;
  status: "signed_up" | "published" | "rewarded";
  statusLabel: string;
  rewardText: string;
}

export const REFERRAL_TIERS: readonly ReferralTier[] = [
  {
    id: "badge",
    target: 1,
    title: "First Creator",
    reward: "1 mo Creator free",
  },
  {
    id: "ambassador",
    target: 5,
    title: "Studio Ambassador",
    reward: "₹1,000 + 25% share",
  },
  {
    id: "theme",
    target: 10,
    title: "Pro Insider",
    reward: "3 mos Pro unlocked",
  },
  {
    id: "partner",
    target: 25,
    title: "CrowdUp Partner",
    reward: "30% lifetime share",
  },
];

export const REFERRAL_STEPS = [
  {
    step: "01",
    title: "Share your invite link",
    detail:
      "Send it on WhatsApp, Instagram, Telegram, or anywhere creators hang out.",
  },
  {
    step: "02",
    title: "Friend publishes",
    detail: "They sign up with your link and publish their CrowdUp page.",
  },
  {
    step: "03",
    title: "You both earn",
    detail:
      "Extended 14-day Creator trial for them, recurring rewards for you.",
  },
] as const;

export const SAMPLE_REFERRAL_STATS = {
  clicks: 48,
  signups: 6,
  published: 3,
  rewardsEarned: 1,
} as const;

export const SAMPLE_REFERRAL_ACTIVITY: readonly ReferralActivityItem[] = [
  {
    id: "r-1",
    name: "Aarav K.",
    status: "rewarded",
    statusLabel: "Reward earned",
    rewardText: "1 mo Creator credited",
  },
  {
    id: "r-2",
    name: "Meera S.",
    status: "published",
    statusLabel: "Published",
    rewardText: "Verification pending",
  },
  {
    id: "r-3",
    name: "Rohan D.",
    status: "signed_up",
    statusLabel: "Signed up",
    rewardText: "Waiting to publish",
  },
];

// Billing plans & types
export type BillingPlanId = "free" | "creator" | "pro";
export type BillingCycle = "monthly" | "annual";
export type PaymentMethodId = "upi" | "card";

export interface BillingPlan {
  id: BillingPlanId;
  name: string;
  tagline: string;
  monthlyPriceInr: number;
  annualMonthlyInr: number;
  recommended?: boolean;
  trialDays?: number;
  ctaLabel: string;
  featuresHeading: string;
  features: readonly string[];
}

export const BILLING_PLANS: readonly BillingPlan[] = [
  {
    id: "free",
    name: "Free",
    tagline: "Everything you need to launch your CrowdUp page.",
    monthlyPriceInr: 0,
    annualMonthlyInr: 0,
    ctaLabel: "Current plan",
    featuresHeading: "Included on Free:",
    features: [
      "Unlimited links & classic blocks",
      "Curated Studio themes & fonts",
      "Basic 7-day click summary",
      "QR Share Card with CrowdUp mark",
    ],
  },
  {
    id: "creator",
    name: "Creator",
    tagline: "Custom branding, gated PDFs, and zero-fee UPI offers.",
    monthlyPriceInr: 499,
    annualMonthlyInr: 399,
    recommended: true,
    trialDays: 7,
    ctaLabel: "Try free for 7 days",
    featuresHeading: "Everything in Free, plus:",
    features: [
      "Remove CrowdUp footer branding",
      "Custom wallpapers, video & spotlight ticker",
      "Gated PDFs & unlimited lead capture",
      "Sell digital products & 1:1 calls with 0% fee",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Full attribution, pixels, and priority creator tools.",
    monthlyPriceInr: 999,
    annualMonthlyInr: 799,
    trialDays: 7,
    ctaLabel: "Try free for 7 days",
    featuresHeading: "Everything in Creator, plus:",
    features: [
      "All-time Growth & Profile Analytics",
      "Meta Pixel & Google Analytics 4",
      "Segmented CSV exports & ?src= funnels",
      "Priority support & early feature access",
    ],
  },
];

export function getBillingPlan(id: BillingPlanId): BillingPlan {
  return BILLING_PLANS.find((p) => p.id === id) ?? BILLING_PLANS[1];
}

// Leads & response block registry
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
  | "Lead Capture"
  | "Commerce & Bookings"
  | "Events & Feedback";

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
