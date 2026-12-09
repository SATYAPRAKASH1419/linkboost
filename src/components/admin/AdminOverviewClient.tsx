"use client";

import { useEffect, useState } from "react";
import { CrowdUpSkeletonOverlay } from "@/components/ui/CrowdUpLoader";
import { getBillingPlan } from "@/lib/constants/billing";
import { formatINR } from "@/lib/utils/format";
import Link from "next/link";
import type { AdminOverviewStats } from "@/lib/admin/types";

export function AdminOverviewClient() {
  const [stats, setStats] = useState<AdminOverviewStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/overview")
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(
            json.error?.message || "Failed to load overview stats",
          );
        }
        if (active) setStats(json.data);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load overview stats",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <CrowdUpSkeletonOverlay size={44}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-28 rounded-2xl bg-surface-card border border-border-subtle animate-pulse"
            />
          ))}
        </div>
      </CrowdUpSkeletonOverlay>
    );
  }

  if (error || !stats) {
    return (
      <div className="rounded-2xl bg-sushi-error-bg border border-border-subtle p-5 text-sm text-sushi-error">
        {error ?? "Unable to load admin overview."}
      </div>
    );
  }

  const cards = [
    {
      label: "Total Creators",
      value: stats.totalUsers,
      sub: `${stats.onboardedUsers} completed onboarding`,
      href: "/admin/users",
    },
    {
      label: "Active Pages",
      value: stats.activePages,
      sub: "Live on /:username",
      href: "/admin/users?status=active",
    },
    {
      label: "Suspended Pages",
      value: stats.suspendedPages,
      sub: "Blocked from public view",
      href: "/admin/users?status=suspended",
    },
    {
      label: "Open Abuse Reports",
      value: stats.openReports,
      sub: "Pending moderation review",
      href: "/admin/reports",
    },
  ];

  return (
    <div className="space-y-6">
      {stats.schemaWarnings.length > 0 && (
        <div className="rounded-2xl bg-sushi-warning-bg border border-border-subtle p-4 space-y-1">
          <p className="text-sm font-semibold text-sushi-warning">
            Database Migration Recommended
          </p>
          {stats.schemaWarnings.map((warning) => (
            <p key={warning} className="text-xs text-text-secondary">
              {warning}
            </p>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl bg-surface-card border border-border-subtle p-5 hover:border-border-default transition-colors"
          >
            <p className="text-xs font-medium text-text-muted uppercase tracking-wider">
              {card.label}
            </p>
            <p className="mt-2 text-3xl font-semibold text-text-primary tabular-nums">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-text-secondary">{card.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl bg-surface-card border border-border-subtle p-5 space-y-4">
          <h2 className="text-base font-semibold text-text-primary">
            Plan Distribution
          </h2>
          <div className="space-y-3">
            {(
              [
                {
                  key: "free",
                  label: `Free (${formatINR(getBillingPlan("free").monthlyPriceInr)}/mo)`,
                  count: stats.planBreakdown.free,
                },
                {
                  key: "creator",
                  label: `Creator (${formatINR(getBillingPlan("creator").monthlyPriceInr)}/mo)`,
                  count: stats.planBreakdown.creator,
                },
                {
                  key: "pro",
                  label: `Pro (${formatINR(getBillingPlan("pro").monthlyPriceInr)}/mo)`,
                  count: stats.planBreakdown.pro,
                },
              ] as const
            ).map((row) => {
              const pct =
                stats.totalUsers > 0
                  ? Math.round((row.count / stats.totalUsers) * 100)
                  : 0;
              return (
                <div key={row.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-text-primary">
                      {row.label}
                    </span>
                    <span className="text-text-secondary tabular-nums">
                      {row.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-surface-subtle overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl bg-surface-card border border-border-subtle p-5 space-y-4">
          <h2 className="text-base font-semibold text-text-primary">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/admin/users"
              className="p-4 rounded-xl bg-surface-subtle hover:bg-surface-panel border border-border-subtle transition-colors"
            >
              <p className="text-sm font-medium text-text-primary">
                Manage Creators
              </p>
              <p className="text-xs text-text-secondary mt-1">
                Search accounts, change plans, or suspend pages
              </p>
            </Link>
            <Link
              href="/admin/reports"
              className="p-4 rounded-xl bg-surface-subtle hover:bg-surface-panel border border-border-subtle transition-colors"
            >
              <p className="text-sm font-medium text-text-primary">
                Review Reports
              </p>
              <p className="text-xs text-text-secondary mt-1">
                Triage abuse reports and take moderation action
              </p>
            </Link>
            <Link
              href="/admin/audit-logs"
              className="p-4 rounded-xl bg-surface-subtle hover:bg-surface-panel border border-border-subtle transition-colors"
            >
              <p className="text-sm font-medium text-text-primary">Audit Log</p>
              <p className="text-xs text-text-secondary mt-1">
                Inspect all suspensions, plan updates, and deletions
              </p>
            </Link>
            <Link
              href="/dashboard"
              className="p-4 rounded-xl bg-surface-subtle hover:bg-surface-panel border border-border-subtle transition-colors"
            >
              <p className="text-sm font-medium text-text-primary">
                Creator Studio
              </p>
              <p className="text-xs text-text-secondary mt-1">
                Switch back to your personal creator workspace
              </p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
