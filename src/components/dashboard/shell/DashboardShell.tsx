"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { DASHBOARD_NAV, type DashboardUser } from "@/lib/constants/dashboard";
import { TopPromoBanner } from "./TopPromoBanner";
import { MobileHeader } from "./MobileHeader";
import { DashboardSidebar } from "./DashboardSidebar";

interface DashboardShellProps {
  user: DashboardUser;
  children: React.ReactNode;
}

export function DashboardShell({ user, children }: DashboardShellProps) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    page: pathname.startsWith("/dashboard/editor"),
    leads: pathname.startsWith("/dashboard/leads"),
    analytics: pathname.startsWith("/dashboard/analytics"),
    settings: pathname.startsWith("/dashboard/settings"),
  });
  const [lastPathname, setLastPathname] = useState(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    if (pathname.startsWith("/dashboard/editor") && !openGroups.page) {
      setOpenGroups((prev) => ({ ...prev, page: true }));
    } else if (pathname.startsWith("/dashboard/leads") && !openGroups.leads) {
      setOpenGroups((prev) => ({ ...prev, leads: true }));
    } else if (
      pathname.startsWith("/dashboard/analytics") &&
      !openGroups.analytics
    ) {
      setOpenGroups((prev) => ({ ...prev, analytics: true }));
    } else if (
      pathname.startsWith("/dashboard/settings") &&
      !openGroups.settings
    ) {
      setOpenGroups((prev) => ({ ...prev, settings: true }));
    }
  }

  const activeNav =
    DASHBOARD_NAV.find((item) =>
      item.href === "/dashboard"
        ? pathname === "/dashboard"
        : pathname.startsWith(item.href),
    ) ?? DASHBOARD_NAV[0];

  const displayName = user.displayName || user.username || "Creator";
  const initials = displayName.trim().charAt(0).toUpperCase();

  function toggleGroup(id: string) {
    if (desktopCollapsed) {
      setDesktopCollapsed(false);
      setOpenGroups((prev) => ({ ...prev, [id]: true }));
      return;
    }
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const sidebarProps = {
    pathname,
    activeNavId: activeNav.id,
    openGroups,
    user,
    displayName,
    initials,
    onToggleCollapse: () => setDesktopCollapsed((prev) => !prev),
    onCloseMobile: () => setMobileNavOpen(false),
    onToggleGroup: toggleGroup,
  };

  const isStudioRoute = pathname.startsWith("/dashboard/editor");

  if (isStudioRoute) {
    return (
      <div className="fixed inset-0 overflow-hidden flex flex-col bg-[#F3F1EC] dark:bg-[#111113] text-text-primary">
        {children}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden flex flex-col bg-surface-panel text-text-primary">
      <TopPromoBanner />

      <div className="flex-1 flex min-h-0">
        <aside
          className={`hidden lg:block lg:shrink-0 h-full transition-[width] duration-200 ${
            desktopCollapsed ? "lg:w-16" : "lg:w-60"
          }`}
        >
          <DashboardSidebar {...sidebarProps} isCollapsed={desktopCollapsed} />
        </aside>

        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-ink/30 backdrop-blur-[1px]"
              onClick={() => setMobileNavOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative z-10 w-64 max-w-[82vw] h-full">
              <DashboardSidebar {...sidebarProps} isCollapsed={false} />
            </aside>
          </div>
        )}

        <div className="flex-1 min-w-0 min-h-0 flex flex-col">
          <MobileHeader
            title={
              pathname === "/dashboard/refer" ? "Refer & Earn" : activeNav.label
            }
            pathname={pathname}
            displayName={displayName}
            initials={initials}
            plan={user.plan}
            onOpenNav={() => setMobileNavOpen(true)}
          />

          <main className="flex-1 min-h-0 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8 lg:py-5">
            <div className="mx-auto w-full max-w-5xl">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
