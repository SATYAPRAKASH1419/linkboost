import { ROUTES } from "./routes";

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
