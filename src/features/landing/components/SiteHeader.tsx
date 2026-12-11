import { Suspense } from "react";
import Link from "next/link";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import { STRINGS } from "@/constants/strings";
import { HeaderAuthControls, HeaderAuthFallback } from "./HeaderAuthControls";

export function AnnouncementBar() {
  const { text, cta, href } = STRINGS.landing.announcement;

  return (
    <div className="selection-inverse bg-wine px-5 py-2.5 text-center text-sm text-blush">
      {text}{" "}
      <Link
        href={href}
        className="link-underline font-semibold text-white hover:text-blush-strong"
      >
        {cta}
      </Link>
    </div>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const src =
    tone === "dark"
      ? ASSETS.brand.logoHorizontalLight
      : ASSETS.brand.logoHorizontalDark;
  return (
    <Link
      href={ROUTES.home}
      className="flex items-center"
      aria-label="CrowdUp home"
    >
      <img src={src} alt="CrowdUp" className="h-8 w-auto" />
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-full bg-surface-card/85 pl-5 pr-2 shadow-[0_10px_30px_-18px_rgba(24,24,27,0.35)] ring-1 ring-border-subtle backdrop-blur-xl sm:pl-6">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {STRINGS.landing.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="fill-hover block rounded-full px-4 py-2 text-[15px] font-medium text-text-secondary transition-colors duration-300 ease-out-quart [--fill:var(--color-blush)] hover:text-wine"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Suspense fallback={<HeaderAuthFallback />}>
            <HeaderAuthControls />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
