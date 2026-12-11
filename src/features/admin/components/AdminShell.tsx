"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AdminActor } from "@/server/services/adminService";
import { ASSETS } from "@/constants/assets";

const ADMIN_NAV = [
  { id: "overview", label: "Overview", href: "/admin" },
  { id: "users", label: "Creators & Plans", href: "/admin/users" },
  { id: "reports", label: "Abuse Reports", href: "/admin/reports" },
  { id: "audit-logs", label: "Audit Log", href: "/admin/audit-logs" },
];

export function AdminShell({
  admin,
  children,
}: {
  admin: AdminActor;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <div className="flex flex-col h-full bg-surface-card border-r border-border-subtle">
      <div className="h-14 px-4 flex items-center justify-between border-b border-border-subtle">
        <Link href="/admin" className="flex items-center gap-2.5">
          <img
            src={ASSETS.brand.appIconGradient}
            alt=""
            className="h-7 w-7 shrink-0 rounded-lg"
          />
          <div>
            <span className="text-sm font-semibold text-text-primary block leading-none">
              CrowdUp
            </span>
            <span className="text-[11px] font-medium text-brand uppercase tracking-wider">
              Admin Console
            </span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {ADMIN_NAV.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-brand-light text-brand"
                  : "text-text-secondary hover:bg-surface-subtle hover:text-text-primary"
              }`}
            >
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border-subtle space-y-2">
        <Link
          href="/dashboard"
          className="flex items-center justify-center w-full px-3 py-2 rounded-lg text-xs font-medium border border-border-default text-text-secondary hover:text-text-primary hover:bg-surface-subtle transition-colors"
        >
          Back to Creator Dashboard
        </Link>
        <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-surface-subtle">
          <div className="min-w-0">
            <p className="text-xs font-medium text-text-primary truncate">
              {admin.displayName}
            </p>
            <p className="text-[11px] text-text-muted truncate">
              {admin.email}
            </p>
          </div>
          <form action="/api/auth/signout" method="post">
            <button
              type="submit"
              className="text-[11px] font-medium text-text-muted hover:text-text-primary px-2 py-1 rounded hover:bg-surface-card transition-colors cursor-pointer"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-surface-panel text-text-primary">
      <aside className="hidden lg:block w-60 shrink-0 sticky top-0 h-screen">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-ink/30 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[82vw] h-full">
            {navContent}
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden h-14 px-4 flex items-center justify-between bg-surface-card border-b border-border-subtle sticky top-0 z-30">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="px-2.5 py-1.5 rounded-lg border border-border-default text-xs font-medium text-text-primary"
          >
            Menu
          </button>
          <span className="text-sm font-semibold text-text-primary">
            CrowdUp Admin
          </span>
          <Link
            href="/dashboard"
            className="text-xs font-medium text-brand hover:underline"
          >
            Dashboard
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {admin.id === "00000000-0000-0000-0000-000000000000" && (
            <div className="mb-4 rounded-xl bg-sushi-warning-bg border border-border-subtle px-4 py-2.5 text-xs text-text-secondary">
              <span className="font-semibold text-sushi-warning">
                Dev Preview Mode:
              </span>{" "}
              Admin auth is temporarily bypassed in{" "}
              <code className="font-mono">development</code>. Production builds
              still require an authenticated admin account.
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
