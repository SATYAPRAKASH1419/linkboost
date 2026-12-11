"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/constants/routes";

const SETTINGS_TABS = [
  { id: "account", label: "Account", href: ROUTES.dashboard.settings.account },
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
  { id: "files", label: "File Manager", href: ROUTES.dashboard.settings.files },
  {
    id: "support",
    label: "Help & Support",
    href: ROUTES.dashboard.settings.support,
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

interface SettingsSectionProps {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  id?: string;
}

/** Reusable card wrapper for a settings section. */
export function SettingsSection({
  title,
  description,
  action,
  children,
  id,
}: SettingsSectionProps) {
  return (
    <section
      id={id}
      className="rounded-xl border border-border-subtle bg-surface-card"
    >
      <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-4">
        <div>
          <h2 className="font-display text-sm font-semibold tracking-tight text-text-primary">
            {title}
          </h2>
          {description && (
            <p className="mt-0.5 text-xs text-text-muted">{description}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className="divide-y divide-border-subtle">{children}</div>
    </section>
  );
}

interface SettingsRowProps {
  label: string;
  description?: string;
  children: ReactNode;
  /** Stacks control below label on small screens when true (default: false) */
  stacked?: boolean;
}

/** A single labelled row inside a SettingsSection. */
export function SettingsRow({
  label,
  description,
  children,
  stacked = false,
}: SettingsRowProps) {
  return (
    <div
      className={`flex gap-4 px-6 py-4 ${stacked ? "flex-col" : "items-center justify-between"}`}
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-text-primary">{label}</p>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-text-muted">
            {description}
          </p>
        )}
      </div>
      <div className={stacked ? "" : "shrink-0"}>{children}</div>
    </div>
  );
}
