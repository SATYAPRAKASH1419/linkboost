"use client";

import type { AnnouncementSettings } from "@/features/editor/types";
import { isAnnouncementActiveNow } from "@/features/editor/data/announcementConstants";

interface AnnouncementBannerProps {
  announcement: AnnouncementSettings;
  targetPosition: "top" | "below_header" | "bottom";
  previewMode: "mobile" | "desktop";
  fullscreenDesktop: boolean;
  publicPage: boolean;
}

export function AnnouncementBanner({
  announcement: activeAnnouncement,
  targetPosition,
  previewMode,
  fullscreenDesktop,
  publicPage,
}: AnnouncementBannerProps) {
  const isVisible = publicPage
    ? isAnnouncementActiveNow(activeAnnouncement)
    : activeAnnouncement.enabled;

  if (!isVisible || activeAnnouncement.position !== targetPosition) {
    return null;
  }

  const activeAnnouncementBg =
    activeAnnouncement.bgGradient || activeAnnouncement.bgColor;
  const msg =
    activeAnnouncement.text.trim() || "NEW DROP Â· 1:1 BOOKINGS OPEN Â·";
  const isTop = targetPosition === "top";
  const topFullBleed = isTop
    ? publicPage
      ? "-mx-5 sm:-mx-6 -mt-10 sm:-mt-14 mb-5 pt-3"
      : previewMode === "desktop"
        ? fullscreenDesktop
          ? "-mx-8 -mt-8 mb-4 pt-3"
          : "-mx-[18px] -mt-6 mb-3 pt-2.5"
        : "-mx-[16px] -mt-[44px] mb-3 pt-[42px]"
    : targetPosition === "below_header"
      ? "mb-3"
      : "mt-3";

  if (activeAnnouncement.style === "marquee") {
    return (
      <div
        className={`self-stretch overflow-hidden py-2 text-[9.5px] font-bold uppercase tracking-[0.14em] ${
          isTop ? topFullBleed : `-mx-[16px] ${topFullBleed}`
        }`}
        style={{
          background: activeAnnouncementBg,
          color: activeAnnouncement.textColor,
        }}
      >
        <div className="flex w-max gap-4 motion-safe:animate-[marquee_14s_linear_infinite]">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="whitespace-nowrap inline-flex items-center gap-1.5"
            >
              {activeAnnouncement.badge !== "none" && (
                <span className="rounded-sm bg-white/20 px-1 py-0.5 text-[8px] font-extrabold">
                  {activeAnnouncement.badge}
                </span>
              )}
              <span>{msg}</span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (activeAnnouncement.style === "banner") {
    return (
      <div
        className={`self-stretch flex flex-wrap items-center gap-1.5 px-3 py-2 text-[10.5px] font-semibold ${
          activeAnnouncement.align === "center"
            ? "justify-center text-center"
            : "justify-between text-left"
        } ${isTop ? topFullBleed : `-mx-[16px] ${topFullBleed}`}`}
        style={{
          background: activeAnnouncementBg,
          color: activeAnnouncement.textColor,
        }}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          {activeAnnouncement.badge !== "none" && (
            <span className="rounded-sm bg-white/20 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wider">
              {activeAnnouncement.badge}
            </span>
          )}
          <span className="truncate">{msg}</span>
        </div>
        {activeAnnouncement.ctaLabel.trim() && (
          <span className="shrink-0 underline underline-offset-2 text-[10px] font-bold">
            {activeAnnouncement.ctaLabel.trim()} â†’
          </span>
        )}
      </div>
    );
  }

  if (activeAnnouncement.style === "pill") {
    return (
      <div
        className={`w-full flex justify-center ${isTop ? "mb-3" : topFullBleed}`}
      >
        <div
          className="inline-flex max-w-full items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-semibold shadow-xs"
          style={{
            background: activeAnnouncementBg,
            color: activeAnnouncement.textColor,
          }}
        >
          {activeAnnouncement.badge !== "none" && (
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[8px] font-bold uppercase">
              {activeAnnouncement.badge}
            </span>
          )}
          <span className="truncate">{msg}</span>
          {activeAnnouncement.ctaLabel.trim() && (
            <span className="shrink-0 text-[9.5px] font-bold opacity-90">
              Â· {activeAnnouncement.ctaLabel.trim()} â†’
            </span>
          )}
        </div>
      </div>
    );
  }

  if (activeAnnouncement.style === "glass_ribbon") {
    return (
      <div
        className={`self-stretch flex flex-wrap items-center justify-between gap-1.5 px-3 py-2 text-[10.5px] font-semibold backdrop-blur-md border border-white/30 shadow-xs ${
          isTop ? topFullBleed : `rounded-xl ${topFullBleed}`
        }`}
        style={{
          background:
            activeAnnouncement.bgGradient ||
            `linear-gradient(135deg, ${activeAnnouncement.bgColor}cc, ${activeAnnouncement.bgColor}88)`,
          color: activeAnnouncement.textColor,
        }}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          {activeAnnouncement.badge !== "none" && (
            <span className="rounded-sm bg-white/25 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wider">
              {activeAnnouncement.badge}
            </span>
          )}
          <span className="truncate">{msg}</span>
        </div>
        {activeAnnouncement.ctaLabel.trim() && (
          <span className="shrink-0 rounded-sm bg-white/25 px-1.5 py-0.5 text-[9.5px] font-bold">
            {activeAnnouncement.ctaLabel.trim()} â†’
          </span>
        )}
      </div>
    );
  }

  if (activeAnnouncement.style === "pulse_live") {
    return (
      <div
        className={`w-full flex justify-center ${isTop ? "mb-3" : topFullBleed}`}
      >
        <div
          className="inline-flex max-w-full items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-semibold shadow-xs"
          style={{
            background: activeAnnouncementBg,
            color: activeAnnouncement.textColor,
          }}
        >
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="truncate">{msg}</span>
          {activeAnnouncement.ctaLabel.trim() && (
            <span className="shrink-0 text-[9.5px] font-bold opacity-90">
              Â· {activeAnnouncement.ctaLabel.trim()} â†’
            </span>
          )}
        </div>
      </div>
    );
  }

  if (activeAnnouncement.style === "gradient_glow") {
    return (
      <div
        className={`w-full flex items-center justify-between gap-2 rounded-xl p-2.5 shadow-md ${
          activeAnnouncement.align === "center"
            ? "flex-col text-center"
            : "text-left"
        } ${isTop ? "mb-3" : topFullBleed}`}
        style={{
          background:
            activeAnnouncement.bgGradient ||
            `linear-gradient(135deg, ${activeAnnouncement.bgColor}, #E23744)`,
          color: activeAnnouncement.textColor,
        }}
      >
        <div
          className={`space-y-0.5 min-w-0 ${activeAnnouncement.align === "center" ? "flex flex-col items-center" : ""}`}
        >
          {activeAnnouncement.badge !== "none" && (
            <span className="inline-block rounded-full bg-white/25 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wider">
              {activeAnnouncement.badge}
            </span>
          )}
          <p className="text-[11px] font-semibold leading-snug break-words">
            {msg}
          </p>
        </div>
        {activeAnnouncement.ctaLabel.trim() && (
          <span className="shrink-0 rounded-md bg-white text-ink px-2 py-1 text-[9.5px] font-bold">
            {activeAnnouncement.ctaLabel.trim()}
          </span>
        )}
      </div>
    );
  }

  if (activeAnnouncement.style === "countdown") {
    return (
      <div
        className={`w-full flex flex-wrap items-center justify-between gap-1.5 rounded-xl px-2.5 py-2 text-[10.5px] font-semibold border border-white/15 ${
          isTop ? "mb-3" : topFullBleed
        }`}
        style={{
          background: activeAnnouncementBg,
          color: activeAnnouncement.textColor,
        }}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="shrink-0 rounded-sm bg-brand px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wider text-white">
            {activeAnnouncement.badge !== "none"
              ? activeAnnouncement.badge
              : "LIMITED"}
          </span>
          <span className="truncate">{msg}</span>
        </div>
        {activeAnnouncement.ctaLabel.trim() && (
          <span className="shrink-0 rounded-md bg-white/20 px-2 py-0.5 text-[9.5px] font-bold">
            {activeAnnouncement.ctaLabel.trim()} â†’
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`w-full flex items-center justify-between gap-2 rounded-xl p-2.5 shadow-xs ${
        activeAnnouncement.align === "center"
          ? "flex-col text-center"
          : "text-left"
      } ${isTop ? "mb-3" : topFullBleed}`}
      style={{
        backgroundColor: activeAnnouncement.bgColor,
        color: activeAnnouncement.textColor,
      }}
    >
      <div
        className={`space-y-0.5 min-w-0 ${activeAnnouncement.align === "center" ? "flex flex-col items-center" : ""}`}
      >
        {activeAnnouncement.badge !== "none" && (
          <span className="inline-block rounded-full bg-white/20 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wider">
            {activeAnnouncement.badge}
          </span>
        )}
        <p className="text-[11px] font-semibold leading-snug break-words">
          {msg}
        </p>
      </div>
      {activeAnnouncement.ctaLabel.trim() && (
        <span className="shrink-0 rounded-md bg-white/20 px-2 py-1 text-[9.5px] font-bold">
          {activeAnnouncement.ctaLabel.trim()}
        </span>
      )}
    </div>
  );
}
