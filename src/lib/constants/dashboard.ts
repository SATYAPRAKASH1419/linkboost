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

export interface DashboardUser {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  plan: "free" | "creator" | "pro";
}

export const DASHBOARD_NAV: DashboardNavItem[] = [
  {
    id: "home",
    label: "Overview",
    href: "/dashboard",
    icon: "home",
  },
  {
    id: "page",
    label: "Page Studio",
    href: "/dashboard/editor",
    icon: "page",
  },
  {
    id: "leads",
    label: "Audience",
    href: "/dashboard/leads",
    icon: "leads",
    children: [
      { id: "directory", label: "Lead Directory", href: "/dashboard/leads" },
      {
        id: "channels",
        label: "Capture Blocks",
        href: "/dashboard/leads?tab=channels",
      },
      {
        id: "automations",
        label: "Export & Webhooks",
        href: "/dashboard/leads?tab=automations",
      },
    ],
  },
  {
    id: "analytics",
    label: "Insights",
    href: "/dashboard/analytics",
    icon: "analytics",
    children: [
      {
        id: "growth-analytics",
        label: "Growth Analytics",
        href: "/dashboard/analytics",
      },
      {
        id: "profile-analytics",
        label: "Profile Analytics",
        href: "/dashboard/analytics?tab=profile",
      },
    ],
  },
  {
    id: "settings",
    label: "Workspace",
    href: "/dashboard/settings",
    icon: "settings",
    children: [
      { id: "account", label: "Account", href: "/dashboard/settings/account" },
      {
        id: "billing",
        label: "Billing & Plan",
        href: "/dashboard/settings/billing",
      },
      {
        id: "payments",
        label: "Payments",
        href: "/dashboard/settings/payments",
      },
      {
        id: "integrations",
        label: "Tracking & Pixels",
        href: "/dashboard/settings/integrations",
      },
      { id: "files", label: "File Manager", href: "/dashboard/settings/files" },
      {
        id: "support",
        label: "Help & Support",
        href: "/dashboard/settings/support",
      },
    ],
  },
];
