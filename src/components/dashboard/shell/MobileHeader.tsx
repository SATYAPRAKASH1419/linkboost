"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GiftIcon, LogoutIcon, MenuIcon } from "./DashboardIcons";

interface MobileHeaderProps {
  title: string;
  pathname: string;
  displayName: string;
  initials: string;
  plan: string;
  onOpenNav: () => void;
}

export function MobileHeader({
  title,
  pathname,
  displayName,
  initials,
  plan,
  onOpenNav,
}: MobileHeaderProps) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!profileMenuOpen) return;
    function handleOutsideClick(e: MouseEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(e.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setProfileMenuOpen(false);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [profileMenuOpen]);

  return (
    <header className="lg:hidden shrink-0 z-20 flex h-13 items-center justify-between gap-3 border-b border-border-subtle bg-surface-card px-4">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onOpenNav}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-text-secondary hover:bg-surface-panel hover:text-text-primary"
          aria-label="Open navigation"
        >
          <MenuIcon />
        </button>
        <h1 className="truncate font-display text-sm font-semibold tracking-tight text-text-primary">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Link
          href="/dashboard/refer"
          aria-label="Refer & Earn"
          title="Refer & Earn"
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
            pathname === "/dashboard/refer"
              ? "border-ink bg-surface-subtle text-text-primary"
              : "border-border-subtle bg-surface-card text-text-secondary hover:bg-surface-panel hover:text-text-primary"
          }`}
        >
          <GiftIcon className="w-4 h-4" />
        </Link>

        <div ref={profileMenuRef} className="relative">
          <button
            type="button"
            onClick={() => setProfileMenuOpen((open) => !open)}
            aria-haspopup="menu"
            aria-expanded={profileMenuOpen}
            aria-label="Account options"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-white ring-offset-2 focus-visible:outline-2 focus-visible:outline-ink transition-transform active:scale-95"
          >
            {initials}
          </button>

          {profileMenuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-10 z-40 w-48 rounded-xl border border-border-default bg-surface-card p-1.5 shadow-lg"
            >
              <div className="border-b border-border-subtle px-2.5 py-2 mb-1">
                <p className="truncate text-xs font-semibold text-text-primary">
                  {displayName}
                </p>
                <p className="truncate font-mono text-[10px] text-text-muted">
                  {plan}
                </p>
              </div>

              <form action="/api/auth/signout" method="POST">
                <button
                  type="submit"
                  role="menuitem"
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-text-secondary hover:bg-surface-panel hover:text-text-primary transition-colors"
                >
                  <LogoutIcon className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
