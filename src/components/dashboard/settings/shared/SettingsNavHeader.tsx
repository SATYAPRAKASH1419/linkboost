"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const SETTINGS_TABS = [
  { id: "account", label: "Account", href: "/dashboard/settings/account" },
  {
    id: "billing",
    label: "Billing & Plan",
    href: "/dashboard/settings/billing",
  },
  { id: "payments", label: "Payments", href: "/dashboard/settings/payments" },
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
] as const;

export function SettingsNavHeader() {
  const pathname = usePathname();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-xl font-semibold tracking-tight text-text-primary">
          Workspace Settings
        </h1>
        <p className="mt-0.5 text-xs text-text-muted">
          Manage your account, billing, payouts, tracking pixels, files, and
          support.
        </p>
      </div>

      <nav
        aria-label="Settings sections"
        className="inline-flex max-w-full overflow-x-auto no-scrollbar rounded-xl border border-border-subtle bg-surface-panel p-1 gap-1"
      >
        {SETTINGS_TABS.map((tab) => {
          const active =
            pathname === tab.href || pathname.startsWith(`${tab.href}/`);
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                active
                  ? "bg-[#161514] dark:bg-white text-white dark:text-[#161514] shadow-2xs"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
