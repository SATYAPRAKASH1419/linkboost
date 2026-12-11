"use client";

import { getPageFontFamily } from "@/lib/pageFonts";
import type { SharedHeaderRenderProps } from "@/features/editor/data/headerTypes";

export function ProHeaderLayouts(p: SharedHeaderRenderProps) {
  const {
    username,
    activeName,
    initial,
    bio,
    bioTrimmed,
    avatarUrl,
    avatarImgStyle,
    headerLayout,
    headerBannerColor,
    showHandle,
    titleStyle,
    titleLogoUrl,
    altTitleFont,
    customTitleColor,
    palette,
    bgTop,
    textColor,
    isLightBg,
    fullBleedTop,
    fullBleedSide,
    titleNode,
  } = p;

  if (headerLayout === "frosted") {
    return (
      <div
        className={`relative self-stretch ${fullBleedSide} ${fullBleedTop} px-4 pt-12 pb-5 mb-1`}
      >
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            maskImage: "linear-gradient(180deg, black 45%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, black 45%, transparent 100%)",
          }}
        >
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt=""
              className="h-full w-full object-cover blur-2xl scale-125 opacity-70"
            />
          ) : (
            <div
              className="h-full w-full opacity-35"
              style={{ backgroundColor: headerBannerColor }}
            />
          )}
        </div>
        <div
          className="relative z-10 flex flex-col items-center rounded-[16px] p-3.5 backdrop-blur-xl text-center shadow-sm"
          style={{
            backgroundColor: isLightBg
              ? "rgba(255,255,255,0.68)"
              : "rgba(24,24,27,0.58)",
            border: isLightBg
              ? "1px solid rgba(255,255,255,0.85)"
              : "1px solid rgba(255,255,255,0.18)",
          }}
        >
          <div
            className="flex h-[58px] w-[58px] items-center justify-center overflow-hidden rounded-full font-display text-[24px]"
            style={{
              backgroundColor: palette.avatarBg,
              color: palette.avatarText,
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
          <div className="mt-2">{titleNode}</div>
          {showHandle && username && (
            <p className="text-[10.5px] font-mono opacity-65 mt-0.5">
              @{username}
            </p>
          )}
          <p className="mt-1 text-[11.5px] opacity-85 leading-snug max-w-[190px]">
            {bioTrimmed}
          </p>
        </div>
      </div>
    );
  }

  if (headerLayout === "cinema") {
    return (
      <div className={`self-stretch ${fullBleedSide} ${fullBleedTop} mb-1`}>
        <div
          className="relative h-[168px] w-full overflow-hidden"
          style={{
            maskImage: "linear-gradient(180deg, black 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, black 55%, transparent 100%)",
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
              className="flex h-full w-full items-center justify-center font-display text-[48px]"
              style={{ backgroundColor: headerBannerColor, color: "#FFFFFF" }}
            >
              {initial}
            </div>
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 35%, transparent 40%, rgba(0,0,0,0.35) 100%)",
            }}
          />
          {showHandle && username && (
            <span className="absolute top-[42px] right-3 rounded-full bg-black/45 px-2.5 py-0.5 font-mono text-[9.5px] text-white backdrop-blur-md border border-white/20">
              @{username}
            </span>
          )}
        </div>
        <div className="px-[16px] -mt-5 relative z-10 text-center">
          {titleNode}
          <p className="mt-1 mx-auto text-[12px] opacity-80 max-w-[210px] leading-snug">
            {bioTrimmed}
          </p>
        </div>
      </div>
    );
  }

  if (headerLayout === "floating_dock") {
    return (
      <div className={`self-stretch ${fullBleedSide} ${fullBleedTop} mb-1.5`}>
        <div
          className="relative h-[100px] w-full overflow-hidden"
          style={{
            maskImage: "linear-gradient(180deg, black 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, black 55%, transparent 100%)",
          }}
        >
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt=""
              className="h-full w-full object-cover blur-xl scale-125 opacity-80"
            />
          ) : (
            <div
              className="h-full w-full"
              style={{ backgroundColor: headerBannerColor }}
            />
          )}
        </div>
        <div className="px-3 -mt-10 relative z-10">
          <div
            className="flex items-center gap-3 rounded-[16px] p-3 backdrop-blur-xl text-left"
            style={{
              backgroundColor: isLightBg
                ? "rgba(255,255,255,0.88)"
                : "rgba(24,24,27,0.84)",
              border: isLightBg
                ? "1px solid rgba(255,255,255,0.9)"
                : "1px solid rgba(255,255,255,0.14)",
              boxShadow: "0 14px 28px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            <div
              className="flex h-[48px] w-[48px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] font-display text-[20px]"
              style={{
                backgroundColor: palette.avatarBg,
                color: palette.avatarText,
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
            <div className="min-w-0 flex-1">
              {titleStyle === "logo" && titleLogoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={titleLogoUrl}
                  alt={activeName}
                  className="max-h-[20px] max-w-[120px] object-contain"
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
                <p className="truncate text-[10px] font-mono opacity-65">
                  @{username}
                </p>
              )}
              <p className="mt-0.5 text-[11px] opacity-80 leading-snug line-clamp-2">
                {bioTrimmed}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (headerLayout === "glass_banner") {
    return (
      <div className={`self-stretch ${fullBleedSide} ${fullBleedTop} mb-1.5`}>
        <div className="relative h-[168px] w-full overflow-hidden flex items-end p-2.5">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              maskImage: "linear-gradient(180deg, black 68%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(180deg, black 68%, transparent 100%)",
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
                className="h-full w-full"
                style={{ backgroundColor: headerBannerColor }}
              />
            )}
          </div>
          <div
            className="relative z-10 w-full flex items-center gap-2.5 rounded-[14px] p-2.5 backdrop-blur-xl text-white"
            style={{
              backgroundColor: "rgba(18, 18, 22, 0.48)",
              border: "1px solid rgba(255, 255, 255, 0.22)",
            }}
          >
            <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/15 font-display text-[16px] border border-white/25">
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
            <div className="min-w-0 flex-1 text-left">
              <p className="truncate text-[13.5px] font-bold leading-tight">
                {activeName}
              </p>
              <p className="truncate text-[10.5px] text-white/80 mt-0.5">
                {bio.trim() ||
                  (showHandle && username ? `@${username}` : "Creator page")}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (headerLayout === "gallery_frame") {
    return (
      <div className="w-full flex flex-col items-center mb-1 pt-1">
        <div
          className="rounded-[18px] bg-white p-2 pb-2.5"
          style={{
            boxShadow:
              "0 18px 34px -16px rgba(0, 0, 0, 0.32), 0 0 0 1px rgba(0, 0, 0, 0.06)",
          }}
        >
          <div
            className="flex h-[96px] w-[132px] items-center justify-center overflow-hidden rounded-[12px] font-display text-[36px]"
            style={{
              backgroundColor: palette.avatarBg,
              color: palette.avatarText,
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
        <div className="mt-3 text-center">{titleNode}</div>
        {showHandle && username && (
          <p className="text-[11px] font-mono opacity-65 mt-0.5">@{username}</p>
        )}
        <p className="mt-1 text-center text-[12px] opacity-80 max-w-[210px] leading-snug">
          {bioTrimmed}
        </p>
      </div>
    );
  }

  if (headerLayout === "mesh_glow") {
    return (
      <div className="relative w-full flex flex-col items-center pt-1 mb-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 h-28 w-44 rounded-full blur-2xl opacity-40"
          style={{
            background: `radial-gradient(circle, ${headerBannerColor}, ${palette.heroBg}, transparent 75%)`,
          }}
        />
        <div
          className="relative z-10 flex h-[74px] w-[74px] items-center justify-center overflow-hidden rounded-full font-display text-[30px]"
          style={{
            backgroundColor: palette.avatarBg,
            color: palette.avatarText,
            boxShadow: `0 12px 26px -10px ${headerBannerColor}88, 0 0 0 3px ${bgTop}`,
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
        <div className="relative z-10 mt-2.5 text-center">{titleNode}</div>
        {showHandle && username && (
          <p className="relative z-10 text-[11px] font-mono opacity-65 mt-0.5">
            @{username}
          </p>
        )}
        <p className="relative z-10 mt-[3px] text-center text-[12px] opacity-80 max-w-[210px] leading-snug">
          {bioTrimmed}
        </p>
      </div>
    );
  }

  if (headerLayout === "prism_glass") {
    return (
      <div
        className={`relative self-stretch ${fullBleedSide} ${fullBleedTop} px-3.5 pt-12 pb-5 mb-1`}
      >
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            maskImage: "linear-gradient(180deg, black 45%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, black 45%, transparent 100%)",
          }}
        >
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt=""
              className="h-full w-full object-cover blur-2xl scale-125 opacity-65"
            />
          ) : (
            <div
              className="h-full w-full opacity-35"
              style={{ backgroundColor: headerBannerColor }}
            />
          )}
        </div>
        <div
          className="relative z-10 flex items-center gap-3 rounded-[16px] p-3 backdrop-blur-xl text-left"
          style={{
            backgroundColor: isLightBg
              ? "rgba(255,255,255,0.72)"
              : "rgba(24,24,27,0.62)",
            border: isLightBg
              ? "1px solid rgba(255,255,255,0.88)"
              : "1px solid rgba(255,255,255,0.18)",
          }}
        >
          <div
            className="flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] font-display text-[22px]"
            style={{
              backgroundColor: palette.avatarBg,
              color: palette.avatarText,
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
          <div className="h-10 w-px bg-current/15 shrink-0" />
          <div className="min-w-0 flex-1">
            {titleStyle === "logo" && titleLogoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={titleLogoUrl}
                alt={activeName}
                className="max-h-[20px] max-w-[120px] object-contain"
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
              <p className="truncate text-[10px] font-mono opacity-65">
                @{username}
              </p>
            )}
            <p className="mt-0.5 text-[11px] opacity-80 leading-snug line-clamp-2">
              {bioTrimmed}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (headerLayout === "halo_blur") {
    return (
      <div
        className={`relative self-stretch ${fullBleedSide} ${fullBleedTop} px-4 pt-11 pb-2 mb-1 flex flex-col items-center`}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[150px] overflow-hidden"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 75% at 50% 42%, black 20%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 75% at 50% 42%, black 20%, transparent 90%)",
          }}
        >
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt=""
              className="h-full w-full object-cover blur-xl scale-125 opacity-75"
            />
          ) : (
            <div
              className="h-full w-full opacity-40"
              style={{ backgroundColor: headerBannerColor }}
            />
          )}
        </div>
        <div
          className="relative z-10 flex h-[74px] w-[74px] items-center justify-center overflow-hidden rounded-full font-display text-[30px]"
          style={{
            backgroundColor: palette.avatarBg,
            color: palette.avatarText,
            boxShadow: `0 10px 24px -10px rgba(0,0,0,0.3), 0 0 0 3px ${bgTop}`,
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
        <div className="relative z-10 mt-2.5 text-center">{titleNode}</div>
        {showHandle && username && (
          <p className="relative z-10 text-[11px] font-mono opacity-65 mt-0.5">
            @{username}
          </p>
        )}
        <p className="relative z-10 mt-[3px] text-center text-[12px] opacity-80 max-w-[210px] leading-snug">
          {bioTrimmed}
        </p>
      </div>
    );
  }

  if (headerLayout === "velvet_fade") {
    return (
      <div className={`self-stretch ${fullBleedSide} ${fullBleedTop} mb-1`}>
        <div
          className="relative h-[156px] w-full overflow-hidden flex items-start justify-center pt-10"
          style={{
            maskImage: "linear-gradient(180deg, black 48%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, black 48%, transparent 100%)",
          }}
        >
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={activeName}
              className="absolute inset-0 h-full w-full object-cover"
              style={avatarImgStyle}
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{ backgroundColor: headerBannerColor }}
            />
          )}
          {showHandle && username && (
            <span className="relative z-10 rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[9.5px] font-medium text-white backdrop-blur-md border border-white/30">
              @{username}
            </span>
          )}
        </div>
        <div className="px-[16px] -mt-4 relative z-10 text-center">
          {titleNode}
          <p className="mt-1 mx-auto text-[12px] opacity-80 max-w-[210px] leading-snug">
            {bioTrimmed}
          </p>
        </div>
      </div>
    );
  }

  // obsidian_glass
  return (
    <div
      className={`relative self-stretch ${fullBleedSide} ${fullBleedTop} px-4 pt-12 pb-5 mb-1`}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage: "linear-gradient(180deg, black 45%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, black 45%, transparent 100%)",
        }}
      >
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt=""
            className="h-full w-full object-cover blur-2xl scale-125 opacity-75"
          />
        ) : (
          <div
            className="h-full w-full opacity-40"
            style={{ backgroundColor: headerBannerColor }}
          />
        )}
      </div>
      <div
        className="relative z-10 flex flex-col items-center rounded-[16px] p-3.5 backdrop-blur-xl text-center text-white shadow-md"
        style={{
          backgroundColor: "rgba(18, 18, 22, 0.72)",
          border: "1px solid rgba(255, 255, 255, 0.16)",
        }}
      >
        <div className="flex h-[58px] w-[58px] items-center justify-center overflow-hidden rounded-full bg-white/15 font-display text-[24px] border border-white/25">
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
        <p className="mt-2 text-[16px] font-bold tracking-[-0.02em] text-white">
          {activeName}
        </p>
        {showHandle && username && (
          <p className="text-[10.5px] font-mono text-white/65 mt-0.5">
            @{username}
          </p>
        )}
        <p className="mt-1 text-[11.5px] text-white/80 leading-snug max-w-[190px]">
          {bioTrimmed}
        </p>
      </div>
    </div>
  );
}
