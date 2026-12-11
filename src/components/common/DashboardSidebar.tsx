"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { DASHBOARD_NAV, type DashboardSubNavItem } from "@/constants/config";
import type { DashboardUser } from "@/types/dashboard";
import { ASSETS } from "@/constants/assets";
import {
  ChevronDownIcon,
  CloseIcon,
  GiftIcon,
  LogoutIcon,
  NavIcon,
  SidebarToggleIcon,
} from "./DashboardIcons";
import { ThemeToggle } from "@/components/common/ThemeToggle";

function SidebarChildLinks({
  childrenItems,
  pathname,
  onNavigate,
}: {
  childrenItems: DashboardSubNavItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab");

  return (
    <>
      {childrenItems.map((child) => {
        const [childBase, childQuery] = child.href.split("#")[0].split("?");
        const childTab = childQuery
          ? new URLSearchParams(childQuery).get("tab")
          : null;
        const isChildActive =
          childBase === "/dashboard/editor" ||
          childBase === "/dashboard/leads" ||
          childBase === "/dashboard/analytics"
            ? pathname === childBase &&
              (childTab
                ? currentTab === childTab
                : !currentTab ||
                  (childBase === "/dashboard/analytics" &&
                    currentTab === "growth"))
            : pathname === childBase;

        return (
          <Link
            key={child.href}
            href={child.href}
            onClick={onNavigate}
            className={`block rounded-md px-2.5 py-1.5 text-xs transition-colors ${
              isChildActive
                ? "text-text-primary font-semibold bg-surface-panel"
                : "text-text-muted hover:text-text-primary hover:bg-surface-panel/60"
            }`}
          >
            {child.label}
          </Link>
        );
      })}
    </>
  );
}

interface DashboardSidebarProps {
  isCollapsed: boolean;
  pathname: string;
  activeNavId: string;
  openGroups: Record<string, boolean>;
  user: DashboardUser;
  displayName: string;
  initials: string;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onToggleGroup: (id: string) => void;
}

export function DashboardSidebar({
  isCollapsed,
  pathname,
  activeNavId,
  openGroups,
  user,
  displayName,
  initials,
  onToggleCollapse,
  onCloseMobile,
  onToggleGroup,
}: DashboardSidebarProps) {
  return (
    <div className="flex h-full flex-col bg-surface-card border-r border-border-subtle">
      <div
        className={`flex h-14 items-center border-b border-border-subtle ${
          isCollapsed ? "justify-center px-2" : "justify-between px-4"
        }`}
      >
        {!isCollapsed && (
          <Link
            href="/dashboard"
            className="flex items-center min-w-0 focus:outline-none"
            onClick={onCloseMobile}
            title="CrowdUp Home"
          >
            <img
              src={ASSETS.brand.logoHorizontalLight}
              alt="CrowdUp"
              className="h-7 w-auto dark:hidden"
            />
            <img
              src={ASSETS.brand.logoHorizontalDark}
              alt="CrowdUp"
              className="hidden h-7 w-auto dark:block"
            />
          </Link>
        )}

        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-panel hover:text-text-primary"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <SidebarToggleIcon />
        </button>

        {!isCollapsed && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-surface-panel hover:text-text-primary"
            aria-label="Close navigation"
          >
            <CloseIcon />
          </button>
        )}
      </div>

      <nav
        aria-label="Dashboard navigation"
        className={`flex-1 space-y-1 py-3 overflow-y-auto no-scrollbar ${isCollapsed ? "px-2" : "px-3"}`}
      >
        {DASHBOARD_NAV.map((item) => {
          const hasChildren = Boolean(item.children?.length);
          const isActive = item.id === activeNavId;
          const isExpanded = Boolean(openGroups[item.id]);

          if (hasChildren && item.children) {
            return (
              <div key={item.id} className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => onToggleGroup(item.id)}
                  aria-expanded={isExpanded && !isCollapsed}
                  title={isCollapsed ? item.label : undefined}
                  className={`w-full flex items-center rounded-lg py-2 text-sm font-medium transition-colors ${
                    isCollapsed ? "justify-center px-2" : "justify-between px-3"
                  } ${
                    isActive
                      ? "bg-surface-subtle text-text-primary font-semibold"
                      : "text-text-secondary hover:bg-surface-panel hover:text-text-primary"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <NavIcon
                      name={item.icon}
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-text-primary" : "text-text-muted"
                      }`}
                    />
                    {!isCollapsed && <span>{item.label}</span>}
                  </span>
                  {!isCollapsed && (
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 text-text-muted transition-transform duration-150 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {!isCollapsed && isExpanded && (
                  <div className="ml-5 space-y-0.5 border-l border-border-subtle pl-3 py-1">
                    <Suspense fallback={null}>
                      <SidebarChildLinks
                        childrenItems={item.children}
                        pathname={pathname}
                        onNavigate={onCloseMobile}
                      />
                    </Suspense>
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onCloseMobile}
              title={isCollapsed ? item.label : undefined}
              className={`flex items-center rounded-lg py-2 text-sm font-medium transition-colors ${
                isCollapsed ? "justify-center px-2" : "gap-2.5 px-3"
              } ${
                isActive
                  ? "bg-surface-subtle text-text-primary font-semibold"
                  : "text-text-secondary hover:bg-surface-panel hover:text-text-primary"
              }`}
            >
              <NavIcon
                name={item.icon}
                className={`w-4 h-4 shrink-0 ${
                  isActive ? "text-text-primary" : "text-text-muted"
                }`}
              />
              {!isCollapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Compact Sidebar Upgrade + Refer Strip (Expanded only) */}
      {!isCollapsed && (
        <div className="px-3 pb-2.5 space-y-1.5">
          {user.plan === "free" && (
            <div className="rounded-xl border border-border-subtle bg-surface-panel/70 p-2.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-text-primary">
                  Free plan
                </span>
                <span className="text-[10px] font-medium text-text-muted">
                  7-day Pro trial
                </span>
              </div>
              <Link
                href="/dashboard/settings/billing"
                onClick={onCloseMobile}
                className="flex h-7 w-full items-center justify-center rounded-lg bg-rose-600 text-[11px] font-semibold text-white transition-colors hover:bg-rose-700"
              >
                Upgrade to Pro
              </Link>
            </div>
          )}

          <Link
            href="/dashboard/refer"
            onClick={onCloseMobile}
            className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 transition-colors ${
              pathname === "/dashboard/refer"
                ? "border-rose-500/50 bg-rose-500/12"
                : "border-rose-500/20 bg-rose-500/[0.05] hover:border-rose-500/40"
            }`}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-rose-500/15 text-rose-600 dark:text-rose-400">
              <GiftIcon className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-semibold text-text-primary truncate flex-1">
              Refer &amp; Earn
            </span>
            <span className="rounded-full bg-rose-600 px-1.5 py-0.5 text-[9px] font-semibold text-white leading-none shrink-0">
              New
            </span>
          </Link>
        </div>
      )}

      <div className="border-t border-border-subtle p-2.5 space-y-2">
        <ThemeToggle variant="sidebar" collapsed={isCollapsed} />

        {isCollapsed && (
          <Link
            href="/dashboard/refer"
            onClick={onCloseMobile}
            title="Refer & Earn"
            className={`flex items-center justify-center rounded-lg px-2 py-2 text-xs font-medium transition-colors ${
              pathname === "/dashboard/refer"
                ? "bg-surface-subtle text-text-primary font-semibold"
                : "text-text-secondary hover:bg-surface-panel hover:text-text-primary"
            }`}
          >
            <GiftIcon className="w-3.5 h-3.5 shrink-0 text-rose-500" />
          </Link>
        )}

        {isCollapsed ? (
          <div className="flex flex-col items-center gap-2">
            <div
              title={`${displayName} (${user.plan})`}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161514] dark:bg-white text-[11px] font-semibold text-white dark:text-[#161514]"
            >
              {initials}
            </div>
            <form action="/api/auth/signout" method="POST">
              <button
                type="submit"
                title="Sign out"
                aria-label="Sign out"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-panel hover:text-text-primary"
              >
                <LogoutIcon />
              </button>
            </form>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 rounded-lg bg-surface-panel px-2.5 py-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#161514] dark:bg-white text-[11px] font-semibold text-white dark:text-[#161514]">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-text-primary">
                  {displayName}
                </p>
                <p className="truncate font-mono text-[10px] text-text-muted">
                  {user.plan}
                </p>
              </div>
            </div>

            <form action="/api/auth/signout" method="POST">
              <button
                type="submit"
                title="Sign out"
                aria-label="Sign out"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-surface-card hover:text-text-primary"
              >
                <LogoutIcon />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
