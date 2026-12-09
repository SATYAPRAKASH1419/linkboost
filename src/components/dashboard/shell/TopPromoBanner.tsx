"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ASSETS } from "@/lib/constants/assetConstants";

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
    ctaHref: "/dashboard/settings/billing",
  },
  {
    id: "pro-trial",
    headline: "Try Pro for free",
    detail:
      "— unlock custom domains, advanced analytics, and zero-fee digital sales.",
    ctaLabel: "Upgrade",
    ctaHref: "/dashboard/settings/billing",
  },
  {
    id: "zero-fee",
    badge: "CREATOR SALE",
    headline: "Zero-fee digital sales",
    detail:
      "— sell gated PDFs, 1:1 bookings, and courses with instant payouts.",
    ctaLabel: "Start selling",
    ctaHref: "/dashboard/editor",
  },
  {
    id: "custom-domain",
    headline: "Go live on your own domain",
    detail: "— connect yourname.com and remove CrowdUp branding.",
    ctaLabel: "Connect domain",
    ctaHref: "/dashboard/settings/account",
  },
];

export function TopPromoBanner() {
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
        <img src={ASSETS.brand.symbolWhite} alt="CrowdUp" className="h-5 w-5" />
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
