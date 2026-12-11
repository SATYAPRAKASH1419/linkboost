"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ASSETS } from "@/constants/assets";
import { DASHBOARD_NAV } from "@/constants/config";
import type { DashboardUser } from "@/types/dashboard";
import { ROUTES } from "@/constants/routes";
import { STRINGS } from "@/constants/strings";
import { GiftIcon, LogoutIcon, MenuIcon } from "./DashboardIcons";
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
    page: pathname.startsWith(ROUTES.dashboard.editor),
    leads: pathname.startsWith(ROUTES.dashboard.leads),
    analytics: pathname.startsWith(ROUTES.dashboard.analytics),
    settings: pathname.startsWith(ROUTES.dashboard.settings.root),
  });
  const [lastPathname, setLastPathname] = useState(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    if (pathname.startsWith(ROUTES.dashboard.editor) && !openGroups.page) {
      setOpenGroups((prev) => ({ ...prev, page: true }));
    } else if (
      pathname.startsWith(ROUTES.dashboard.leads) &&
      !openGroups.leads
    ) {
      setOpenGroups((prev) => ({ ...prev, leads: true }));
    } else if (
      pathname.startsWith(ROUTES.dashboard.analytics) &&
      !openGroups.analytics
    ) {
      setOpenGroups((prev) => ({ ...prev, analytics: true }));
    } else if (
      pathname.startsWith(ROUTES.dashboard.settings.root) &&
      !openGroups.settings
    ) {
      setOpenGroups((prev) => ({ ...prev, settings: true }));
    }
  }

  const activeNav =
    DASHBOARD_NAV.find((item) =>
      item.href === ROUTES.dashboard.root
        ? pathname === ROUTES.dashboard.root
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

  const isStudioRoute = pathname.startsWith(ROUTES.dashboard.editor);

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
              pathname === ROUTES.dashboard.refer
                ? STRINGS.referTitle
                : activeNav.label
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

interface PromoAd {
  id: string;
  badge?: string;
  headline: string;
  detail: string;
  ctaLabel: string;
  ctaHref: string;
}

const PROMO_ADS: PromoAd[] = [
  {
    id: "black-friday",
    badge: "BLACK FRIDAY",
    headline: "50% off Creator & Pro plans",
    detail: "— lock in annual pricing before the sale ends.",
    ctaLabel: "Claim 50% off",
    ctaHref: ROUTES.dashboard.settings.billing,
  },
  {
    id: "pro-trial",
    headline: "Try Pro for free",
    detail:
      "— unlock custom domains, advanced analytics, and zero-fee digital sales.",
    ctaLabel: "Upgrade",
    ctaHref: ROUTES.dashboard.settings.billing,
  },
  {
    id: "zero-fee",
    badge: "CREATOR SALE",
    headline: "Zero-fee digital sales",
    detail:
      "— sell gated PDFs, 1:1 bookings, and courses with instant payouts.",
    ctaLabel: "Start selling",
    ctaHref: ROUTES.dashboard.editor,
  },
  {
    id: "custom-domain",
    headline: "Go live on your own domain",
    detail: "— connect yourname.com and remove CrowdUp branding.",
    ctaLabel: "Connect domain",
    ctaHref: ROUTES.dashboard.settings.account,
  },
];

function TopPromoBanner() {
  const [promoIndex, setPromoIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % PROMO_ADS.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const activePromo = PROMO_ADS[promoIndex];

  return (
    <div className="relative z-30 shrink-0 flex h-14 sm:h-10 items-center justify-between gap-2 sm:gap-3 bg-gradient-deep-berry px-3 sm:px-4 text-white border-b border-white/10 overflow-hidden">
      <div className="hidden sm:flex items-center gap-2 shrink-0">
        <img
          src={ASSETS.brand.symbolWhite}
          alt={STRINGS.brandName}
          className="h-5 w-5"
        />
      </div>

      <div
        key={activePromo.id}
        className="promo-zoom-cycle flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-2 gap-y-1 text-center text-[11px] sm:text-xs mx-auto min-w-0 max-w-full"
      >
        {activePromo.badge && (
          <span className="shrink-0 rounded-full bg-white/15 px-2 py-0.5 text-[9.5px] sm:text-[10px] font-bold tracking-wider text-white">
            {activePromo.badge}
          </span>
        )}
        <p className="text-[#FFF5F2]/95 truncate max-w-[220px] sm:max-w-none">
          <span className="font-semibold text-white">
            {activePromo.headline}
          </span>
          <span className="hidden md:inline text-[#FFF5F2]/85">
            {" "}
            {activePromo.detail}
          </span>
        </p>
        <Link
          href={activePromo.ctaHref}
          className="shrink-0 inline-flex h-6 items-center gap-1 rounded-full bg-[#FFF5F2] px-2.5 text-[10.5px] sm:text-[11px] font-semibold text-[#B92335] shadow-xs hover:bg-white transition-colors"
        >
          <svg
            className="w-3 h-3"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
          <span>{activePromo.ctaLabel}</span>
        </Link>
      </div>

      <div className="hidden sm:block w-5 shrink-0" aria-hidden="true" />
    </div>
  );
}

interface MobileHeaderProps {
  title: string;
  pathname: string;
  displayName: string;
  initials: string;
  plan: string;
  onOpenNav: () => void;
}

function MobileHeader({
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
          href={ROUTES.dashboard.refer}
          aria-label={STRINGS.referTitle}
          title={STRINGS.referTitle}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
            pathname === ROUTES.dashboard.refer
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

              <form action={ROUTES.api.auth.signout} method="POST">
                <button
                  type="submit"
                  role="menuitem"
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-text-secondary hover:bg-surface-panel hover:text-text-primary transition-colors"
                >
                  <LogoutIcon className="w-3.5 h-3.5" />
                  <span>{STRINGS.signOutText}</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
