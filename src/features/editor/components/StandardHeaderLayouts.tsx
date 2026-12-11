"use client";

import type { CSSProperties } from "react";
import { getPageFontFamily } from "@/lib/pageFonts";
import type { SharedHeaderRenderProps } from "@/features/editor/data/headerTypes";

export function StandardHeaderLayouts(p: SharedHeaderRenderProps) {
  const {
    username,
    activeName,
    initial,
    bioTrimmed,
    avatarUrl,
    avatarImgStyle,
    avatarDimClass,
    avatarRadiusClass,
    avatarBorder,
    avatarBorderStyle,
    headerLayout,
    frameShape,
    headerBannerColor,
    showHandle,
    showAvatar,
    titleStyle,
    titleLogoUrl,
    altTitleFont,
    customTitleColor,
    palette,
    bgTop,
    textColor,
    fullBleedTop,
    fullBleedSide,
    titleNode,
    detailsBlock,
  } = p;

  if (headerLayout === "spotlight") {
    return (
      <div className={`self-stretch ${fullBleedSide} ${fullBleedTop} mb-1`}>
        <div
          className="relative h-[132px] w-full overflow-hidden"
          style={{
            maskImage: "linear-gradient(180deg, black 50%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, black 50%, transparent 100%)",
          }}
        >
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={activeName}
              className="h-full w-full object-cover"
              style={avatarImgStyle}
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center font-display text-[44px]"
              style={{
                backgroundColor: palette.avatarBg,
                color: palette.avatarText,
              }}
            >
              {initial}
            </div>
          )}
        </div>
        <div className="px-[16px] -mt-2 relative z-10 text-center">
          {titleNode}
          {showHandle && username && (
            <p className="text-[11px] font-mono opacity-65 mt-0.5">
              @{username}
            </p>
          )}
          {bioTrimmed && (
            <p className="mt-[4px] mx-auto text-[12px] opacity-80 max-w-[230px] leading-snug whitespace-pre-line break-words">
              {bioTrimmed}
            </p>
          )}
          {detailsBlock}
        </div>
      </div>
    );
  }

  if (headerLayout === "banner") {
    return (
      <div className={`self-stretch ${fullBleedSide} ${fullBleedTop} mb-1`}>
        <div
          className="h-[88px] w-full relative"
          style={{ backgroundColor: headerBannerColor }}
        >
          <div
            className={`absolute -bottom-[32px] left-1/2 -translate-x-1/2 flex h-[64px] w-[64px] items-center justify-center overflow-hidden font-display text-[26px] font-normal ${avatarRadiusClass}`}
            style={{
              backgroundColor: palette.avatarBg,
              color: palette.avatarText,
              boxShadow: `0 0 0 3.5px ${bgTop}`,
              ...avatarBorderStyle,
            }}
          >
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt={activeName}
                className="h-full w-full object-cover"
                style={avatarImgStyle}
              />
            ) : (
              initial
            )}
          </div>
        </div>
        <div className="px-[16px] pt-[38px] text-center">
          {titleNode}
          {showHandle && username && (
            <p className="text-[11px] font-mono opacity-65 mt-0.5">
              @{username}
            </p>
          )}
          {bioTrimmed && (
            <p className="mt-[4px] mx-auto text-[12px] opacity-80 max-w-[230px] leading-snug whitespace-pre-line break-words">
              {bioTrimmed}
            </p>
          )}
          {detailsBlock}
        </div>
      </div>
    );
  }

  if (headerLayout === "minimal") {
    return (
      <div className="w-full flex items-center gap-3 text-left mb-1">
        <div
          className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden font-display text-[22px] font-normal ${avatarRadiusClass}`}
          style={{
            backgroundColor: palette.avatarBg,
            color: palette.avatarText,
            boxShadow: "0 0 0 3px rgba(128, 128, 128, 0.16)",
            ...avatarBorderStyle,
          }}
        >
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={activeName}
              className="h-full w-full object-cover"
            />
          ) : (
            initial
          )}
        </div>
        <div className="min-w-0 flex-1">
          {titleStyle === "logo" && titleLogoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={titleLogoUrl}
              alt={activeName}
              className="max-h-[22px] max-w-[130px] object-contain"
            />
          ) : (
            <p
              className="truncate text-[15px] font-bold tracking-[-0.02em]"
              style={{
                color: customTitleColor ?? textColor,
                fontFamily: altTitleFont
                  ? getPageFontFamily("Playfair Display")
                  : undefined,
              }}
            >
              {activeName}
            </p>
          )}
          {showHandle && username && (
            <p className="truncate text-[10.5px] font-mono opacity-65">
              @{username}
            </p>
          )}
          {bioTrimmed && (
            <p className="mt-[2px] text-[11px] opacity-80 leading-snug whitespace-pre-line break-words">
              {bioTrimmed}
            </p>
          )}
          {detailsBlock}
        </div>
      </div>
    );
  }

  // classic or framed
  const framedBoxStyle: CSSProperties = {
    backgroundColor: palette.avatarBg,
    color: palette.avatarText,
    boxShadow:
      "0 8px 20px -10px rgba(0, 0, 0, 0.25), 0 0 0 3px rgba(128, 128, 128, 0.14)",
    ...(headerLayout === "classic" ? avatarBorderStyle : {}),
  };
  let framedClass = `${avatarDimClass} ${avatarRadiusClass}`;
  if (headerLayout === "framed") {
    if (frameShape === "arch") {
      framedClass = "h-[86px] w-[70px] rounded-t-full rounded-b-[16px]";
    } else if (frameShape === "capsule") {
      framedClass = "h-[60px] w-[96px] rounded-full -rotate-3";
    } else if (frameShape === "seal") {
      framedClass = "h-[80px] w-[80px]";
      framedBoxStyle.clipPath = "url(#lb-seal-clip)";
      framedBoxStyle.boxShadow = "none";
    } else if (frameShape === "prism") {
      framedClass = "h-[78px] w-[78px]";
      framedBoxStyle.clipPath = "url(#lb-prism-clip)";
      framedBoxStyle.boxShadow = "none";
    } else {
      framedClass = "h-[74px] w-[74px] rounded-[22px]";
    }
  }

  return (
    <>
      <svg
        width="0"
        height="0"
        className="absolute pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="lb-seal-clip" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0.02 C0.56,0.02,0.59,0.08,0.65,0.06 C0.71,0.04,0.76,0.08,0.79,0.14 C0.82,0.2,0.89,0.2,0.92,0.26 C0.95,0.32,0.92,0.39,0.95,0.45 C0.98,0.5,0.98,0.5,0.95,0.55 C0.92,0.61,0.95,0.68,0.92,0.74 C0.89,0.8,0.82,0.8,0.79,0.86 C0.76,0.92,0.71,0.96,0.65,0.94 C0.59,0.92,0.56,0.98,0.5,0.98 C0.44,0.98,0.41,0.92,0.35,0.94 C0.29,0.96,0.24,0.92,0.21,0.86 C0.18,0.8,0.11,0.8,0.08,0.74 C0.05,0.68,0.08,0.61,0.05,0.55 C0.02,0.5,0.02,0.5,0.05,0.45 C0.08,0.39,0.05,0.32,0.08,0.26 C0.11,0.2,0.18,0.2,0.21,0.14 C0.24,0.08,0.29,0.04,0.35,0.06 C0.41,0.08,0.44,0.02,0.5,0.02 Z" />
          </clipPath>
          <clipPath id="lb-prism-clip" clipPathUnits="objectBoundingBox">
            <path d="M0.34,0.03 L0.66,0.03 Q0.74,0.03,0.8,0.09 L0.91,0.2 Q0.97,0.26,0.97,0.34 L0.97,0.66 Q0.97,0.74,0.91,0.8 L0.8,0.91 Q0.74,0.97,0.66,0.97 L0.34,0.97 Q0.26,0.97,0.2,0.91 L0.09,0.8 Q0.03,0.74,0.03,0.66 L0.03,0.34 Q0.03,0.26,0.09,0.2 L0.2,0.09 Q0.26,0.03,0.34,0.03 Z" />
          </clipPath>
        </defs>
      </svg>
      {showAvatar && (
        <div
          className={
            headerLayout === "framed" &&
            (frameShape === "seal" || frameShape === "prism")
              ? "drop-shadow-[0_10px_18px_rgba(0,0,0,0.18)]"
              : ""
          }
        >
          <div
            className={`flex shrink-0 items-center justify-center overflow-hidden font-display font-normal transition-all ${framedClass}`}
            style={framedBoxStyle}
          >
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt={activeName}
                className={`h-full w-full object-cover ${headerLayout === "classic" && avatarBorder === "gradient" ? avatarRadiusClass : ""}`}
                style={avatarImgStyle}
              />
            ) : (
              initial
            )}
          </div>
        </div>
      )}

      {titleNode && (
        <div className={`${showAvatar ? "mt-2.5" : ""} text-center w-full`}>
          {titleNode}
        </div>
      )}
      {showHandle && username && (
        <p className="text-[11px] font-mono opacity-65 mt-0.5">@{username}</p>
      )}
      {bioTrimmed && (
        <p className="mt-[4px] text-center text-[12px] opacity-80 max-w-[230px] leading-snug whitespace-pre-line break-words">
          {bioTrimmed}
        </p>
      )}
      {detailsBlock}
    </>
  );
}
