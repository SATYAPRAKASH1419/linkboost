"use client";

import type {
  AnnouncementSettings,
  AnnouncementStyle,
} from "@/features/editor/types";

interface AnnouncementPreviewProps {
  settings: AnnouncementSettings;
  style: AnnouncementStyle;
}

export function AnnouncementPreview({
  settings,
  style,
}: AnnouncementPreviewProps) {
  const {
    enabled,
    text,
    badge,
    ctaLabel,
    bgColor,
    bgGradient,
    textColor,
    align,
  } = settings;
  const activeBg = bgGradient || bgColor;
  const displayText = text.trim() || "NEW DROP Â· 1:1 BOOKINGS OPEN Â·";

  return (
    <div
      className={`transition-opacity ${enabled ? "opacity-100" : "opacity-45"}`}
    >
      {style === "marquee" && (
        <div
          className="overflow-hidden rounded-xl py-2.5 text-[11px] font-bold uppercase tracking-[0.14em]"
          style={{ background: activeBg, color: textColor }}
        >
          <div className="flex w-max gap-6 motion-safe:animate-[marquee_14s_linear_infinite]">
            <span>{displayText}</span>
            <span>{displayText}</span>
            <span>{displayText}</span>
            <span>{displayText}</span>
          </div>
        </div>
      )}

      {style === "banner" && (
        <div
          className={`flex flex-wrap items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold ${
            align === "center"
              ? "justify-center text-center"
              : "justify-between text-left"
          }`}
          style={{ background: activeBg, color: textColor }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {badge !== "none" && (
              <span className="rounded-md bg-white/20 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider">
                {badge}
              </span>
            )}
            <span className="truncate">{displayText}</span>
          </div>
          {ctaLabel.trim() && (
            <span className="shrink-0 rounded-md bg-white/20 px-2 py-0.5 text-[11px] font-bold underline-offset-2">
              {ctaLabel.trim()} â†’
            </span>
          )}
        </div>
      )}

      {style === "pill" && (
        <div className="flex justify-center">
          <div
            className="inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-xs"
            style={{ background: activeBg, color: textColor }}
          >
            {badge !== "none" && (
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider">
                {badge}
              </span>
            )}
            <span className="truncate">{displayText}</span>
            {ctaLabel.trim() && (
              <span className="shrink-0 text-[11px] font-bold opacity-90">
                Â· {ctaLabel.trim()} â†’
              </span>
            )}
          </div>
        </div>
      )}

      {style === "card" && (
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl p-3.5 shadow-xs ${
            align === "center" ? "flex-col text-center" : "text-left"
          }`}
          style={{ background: activeBg, color: textColor }}
        >
          <div
            className={`space-y-1 min-w-0 ${align === "center" ? "flex flex-col items-center" : ""}`}
          >
            {badge !== "none" && (
              <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider">
                {badge}
              </span>
            )}
            <p className="text-xs font-semibold leading-snug">{displayText}</p>
          </div>
          {ctaLabel.trim() && (
            <span className="shrink-0 rounded-lg bg-white/20 px-3 py-1.5 text-[11px] font-bold">
              {ctaLabel.trim()}
            </span>
          )}
        </div>
      )}

      {style === "glass_ribbon" && (
        <div
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold backdrop-blur-md border border-white/30 shadow-xs"
          style={{
            background:
              bgGradient ||
              `linear-gradient(135deg, ${bgColor}cc, ${bgColor}88)`,
            color: textColor,
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {badge !== "none" && (
              <span className="rounded-md bg-white/25 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider">
                {badge}
              </span>
            )}
            <span className="truncate">{displayText}</span>
          </div>
          {ctaLabel.trim() && (
            <span className="shrink-0 rounded-md bg-white/25 px-2 py-0.5 text-[11px] font-bold">
              {ctaLabel.trim()} â†’
            </span>
          )}
        </div>
      )}

      {style === "pulse_live" && (
        <div className="flex justify-center">
          <div
            className="inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-xs"
            style={{ background: activeBg, color: textColor }}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate">{displayText}</span>
            {ctaLabel.trim() && (
              <span className="shrink-0 text-[11px] font-bold opacity-90">
                Â· {ctaLabel.trim()} â†’
              </span>
            )}
          </div>
        </div>
      )}

      {style === "gradient_glow" && (
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl p-3.5 shadow-md ${
            align === "center" ? "flex-col text-center" : "text-left"
          }`}
          style={{
            background:
              bgGradient || `linear-gradient(135deg, ${bgColor}, #E23744)`,
            color: textColor,
          }}
        >
          <div
            className={`space-y-1 min-w-0 ${align === "center" ? "flex flex-col items-center" : ""}`}
          >
            {badge !== "none" && (
              <span className="inline-block rounded-full bg-white/25 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider">
                {badge}
              </span>
            )}
            <p className="text-xs font-semibold leading-snug">{displayText}</p>
          </div>
          {ctaLabel.trim() && (
            <span className="shrink-0 rounded-lg bg-white text-ink px-3 py-1.5 text-[11px] font-bold">
              {ctaLabel.trim()}
            </span>
          )}
        </div>
      )}

      {style === "countdown" && (
        <div
          className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold border border-white/15"
          style={{ background: activeBg, color: textColor }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="shrink-0 rounded-md bg-brand px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white">
              {badge !== "none" ? badge : "LIMITED"}
            </span>
            <span className="truncate">{displayText}</span>
          </div>
          {ctaLabel.trim() && (
            <span className="shrink-0 rounded-lg bg-white/20 px-2.5 py-1 text-[11px] font-bold">
              {ctaLabel.trim()} â†’
            </span>
          )}
        </div>
      )}
    </div>
  );
}
