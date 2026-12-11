"use client";

import { useState } from "react";
import Link from "next/link";
import { ASSETS } from "@/constants/assets";
import { getPageFontFamily } from "@/lib/pageFonts";
import { DEFAULT_ANNOUNCEMENT_SETTINGS } from "@/features/editor/data/announcementConstants";
import { DEFAULT_QR_SETTINGS } from "@/features/editor/data/qrConstants";
import {
  DEFAULT_WALLPAPER_OPTIONS,
  DEFAULT_WALLPAPER_TRANSFORM,
} from "@/features/editor/data/themeConstants";
import type {
  AdditionalProfileDetails,
  AnnouncementSettings,
  AvatarBorder,
  AvatarShape,
  AvatarSize,
  BlockKind,
  BlockMeta,
  CornerIdx,
  EditorTab,
  LogoAlignment,
  QrCodeSettings,
  ShadowStyle,
  WallpaperCustomOptions,
  WallpaperStyle,
  WallpaperTransform,
} from "@/features/editor/types";
import {
  THEME_PALETTES,
  buildWallpaperBackground,
  isLightColor,
} from "@/features/editor/data/previewPalettes";
import { AnnouncementBanner } from "@/features/editor/components/AnnouncementBanner";
import { PreviewHeaderSection } from "@/features/editor/components/PreviewHeaderSection";
import {
  PreviewBlocksSection,
  PreviewSocialsRow,
} from "@/features/editor/components/PreviewBlocksSection";
import { WallpaperMediaLayer } from "@/features/editor/components/WallpaperMediaLayer";
import { PreviewFlipContainer } from "@/features/editor/components/PreviewFlipContainer";

export type PageThemeId = "porcelain" | "wine" | "blush" | "ink" | "cranberry";
export type ButtonStyle = "filled" | "outline" | "soft";
export type CornerStyle = "rounded" | "pill";

export interface PreviewBlock {
  id: string;
  type: "link" | "product_card" | "header";
  kind?: BlockKind;
  layout?: "classic" | "youtube" | "featured" | "poster";
  title: string;
  subtitle: string;
  url?: string;
  price?: string;
  thumbnailUrl?: string;
  meta?: BlockMeta;
  enabled: boolean;
}

export interface PreviewSocial {
  id: "instagram" | "youtube" | "x" | "website";
  label: string;
  url?: string;
  enabled: boolean;
}

export interface EditorPhonePreviewProps {
  username: string;
  displayName: string;
  bio: string;
  avatarUrl?: string | null;
  avatarTransform?: { zoom: number; offsetX: number; offsetY: number };
  headerLayout?:
    | "classic"
    | "spotlight"
    | "banner"
    | "framed"
    | "minimal"
    | "frosted"
    | "cinema"
    | "floating_dock"
    | "glass_banner"
    | "gallery_frame"
    | "mesh_glow"
    | "prism_glass"
    | "halo_blur"
    | "velvet_fade"
    | "obsidian_glass";
  frameShape?: "arch" | "squircle" | "capsule" | "seal" | "prism";
  headerBannerColor?: string;
  tickerEnabled?: boolean;
  tickerText?: string;
  tickerBgColor?: string;
  tickerTextColor?: string;
  announcement?: AnnouncementSettings;
  showHandle?: boolean;
  showHeader?: boolean;
  showAvatar?: boolean;
  showDisplayName?: boolean;
  showBio?: boolean;
  showDetails?: boolean;
  avatarSize?: AvatarSize;
  avatarShape?: AvatarShape;
  avatarBorder?: AvatarBorder;
  avatarBorderWidth?: number;
  titleStyle?: "text" | "logo";
  titleLogoUrl?: string | null;
  titleLogoAlt?: string;
  showTitleLogo?: boolean;
  titleLogoWidth?: number;
  titleLogoAlign?: LogoAlignment;
  altTitleFont?: boolean;
  customTitleColor?: string;
  details?: AdditionalProfileDetails;
  previewMode?: "mobile" | "tablet" | "desktop";
  fullscreenDesktop?: boolean;
  publicPage?: boolean;
  themeId: PageThemeId;
  wallpaperStyle?: WallpaperStyle;
  wallpaperImageUrl?: string | null;
  wallpaperVideoUrl?: string | null;
  wallpaperTransform?: WallpaperTransform;
  wallpaperOptions?: WallpaperCustomOptions;
  buttonStyle: ButtonStyle;
  cornerStyle: CornerStyle;
  cornerIdx?: CornerIdx;
  btnShadow?: ShadowStyle;
  btnShadowColor?: string;
  blocks: PreviewBlock[];
  socials?: PreviewSocial[];
  highlightedBlockId?: string | null;
  customBgColor?: string;
  customBtnColor?: string;
  customBtnTextColor?: string;
  customPageTextColor?: string;
  customPageFont?: string;
  qrSettings?: QrCodeSettings;
  isShareFlipped?: boolean;
  onShareFlipChange?: (flipped: boolean) => void;
  studioInteractive?: boolean;
  studioActiveTab?: EditorTab;
  selectedBlockId?: string | null;
  onStudioSelectTab?: (tab: EditorTab) => void;
  onStudioSelectBlock?: (blockId: string | null) => void;
  onStudioMoveBlock?: (blockId: string, dir: -1 | 1) => void;
  onStudioCycleBlockLayout?: (blockId: string) => void;
}

export function EditorPhonePreview({
  username,
  displayName,
  bio,
  avatarUrl,
  avatarTransform = { zoom: 1, offsetX: 0, offsetY: 0 },
  headerLayout = "classic",
  frameShape = "arch",
  headerBannerColor = "#5C0F1B",
  tickerEnabled = false,
  tickerText = "NEW DROP Ã‚Â· 1:1 BOOKINGS OPEN Ã‚Â·",
  tickerBgColor = "#18181B",
  tickerTextColor = "#FFFFFF",
  announcement,
  showHandle = false,
  showHeader = true,
  showAvatar = true,
  showDisplayName = true,
  showBio = true,
  showDetails = true,
  avatarSize = "md",
  avatarShape = "circle",
  avatarBorder = "none",
  avatarBorderWidth = 2,
  titleStyle = "text",
  titleLogoUrl = null,
  titleLogoAlt = "",
  showTitleLogo = true,
  titleLogoWidth = 130,
  titleLogoAlign = "center",
  altTitleFont = false,
  customTitleColor,
  details,
  previewMode = "mobile",
  fullscreenDesktop = false,
  publicPage = false,
  themeId,
  wallpaperStyle = "fill",
  wallpaperImageUrl = null,
  wallpaperVideoUrl = null,
  wallpaperTransform = DEFAULT_WALLPAPER_TRANSFORM,
  wallpaperOptions = DEFAULT_WALLPAPER_OPTIONS,
  buttonStyle,
  cornerStyle,
  cornerIdx,
  btnShadow = "none",
  btnShadowColor,
  blocks,
  socials,
  highlightedBlockId,
  customBgColor,
  customBtnColor,
  customBtnTextColor,
  customPageTextColor,
  customPageFont,
  qrSettings = DEFAULT_QR_SETTINGS,
  isShareFlipped,
  onShareFlipChange,
  studioInteractive = false,
  studioActiveTab,
  selectedBlockId,
  onStudioSelectTab,
  onStudioSelectBlock,
  onStudioMoveBlock,
  onStudioCycleBlockLayout,
}: EditorPhonePreviewProps) {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const flipped =
    isShareFlipped !== undefined ? isShareFlipped : internalFlipped;
  const setFlipped = (next: boolean) => {
    if (onShareFlipChange) onShareFlipChange(next);
    else setInternalFlipped(next);
  };

  const palette = THEME_PALETTES[themeId];
  const bgTop = customBgColor ?? palette.bgTop;
  const bgBottom = customBgColor ?? palette.bgBottom;
  const textColor = customPageTextColor ?? palette.text;
  const btnBg = customBtnColor ?? palette.btnBg;
  const btnText = customBtnTextColor ?? palette.btnText;
  const fontFamily = customPageFont ?? "Inter";
  const isLightBg = isLightColor(bgTop, palette.isLight);

  const activeName =
    displayName.trim() || (username ? `@${username}` : "Your Name");
  const initial = (activeName.replace(/^@/, "")[0] || "C").toUpperCase();
  const radiusClass =
    cornerStyle === "pill" ? "rounded-full" : "rounded-[13px]";
  const cornerRadiusPx =
    cornerIdx === 0
      ? "4px"
      : cornerIdx === 1
        ? "8px"
        : cornerIdx === 2
          ? "14px"
          : cornerIdx === 3
            ? "999px"
            : undefined;

  const wallpaperBgStyle = buildWallpaperBackground(
    wallpaperStyle,
    bgTop,
    bgBottom,
    headerBannerColor || palette.heroBg,
    wallpaperOptions,
  );
  const isMediaWallpaper =
    wallpaperStyle === "image" || wallpaperStyle === "video";
  const resolvedFontFamily = getPageFontFamily(fontFamily);

  const visibleBlocks = blocks.filter((b) => b.enabled);
  const activeSocials = (
    socials ?? [
      { id: "instagram", label: "Instagram", enabled: true },
      { id: "youtube", label: "YouTube", enabled: true },
      { id: "x", label: "X", enabled: true },
    ]
  ).filter((s) => s.enabled);

  const activeAnnouncement: AnnouncementSettings = announcement ?? {
    ...DEFAULT_ANNOUNCEMENT_SETTINGS,
    enabled: tickerEnabled,
    text: tickerText,
    bgColor: tickerBgColor,
    textColor: tickerTextColor,
  };
  const announcementTopActive =
    activeAnnouncement.enabled && activeAnnouncement.position === "top";
  const contentPreviewMode: "mobile" | "desktop" =
    previewMode === "desktop" ? "desktop" : "mobile";

  const screenContent = (
    <div
      className={
        publicPage
          ? "relative w-full max-w-[540px] flex-1 flex flex-col items-center px-5 pt-10 pb-12 sm:px-6 sm:pt-14"
          : `relative h-full w-full overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex flex-col items-center transition-colors duration-300 ${
              previewMode === "desktop"
                ? fullscreenDesktop
                  ? "rounded-b-[16px] px-8 pt-8 pb-10"
                  : "rounded-b-[14px] px-[18px] pt-6 pb-[20px]"
                : "rounded-[34px] px-[16px] pt-[44px] pb-[20px]"
            }`
      }
      style={
        publicPage
          ? undefined
          : {
              ...(isMediaWallpaper
                ? { backgroundColor: "transparent" }
                : wallpaperBgStyle),
              color: textColor,
              fontFamily: resolvedFontFamily,
            }
      }
    >
      <div
        className="relative z-10 w-full flex-1 flex flex-col items-center"
        onClick={() => {
          if (!publicPage && studioInteractive) {
            onStudioSelectBlock?.(null);
          }
        }}
      >
        {!publicPage &&
        studioInteractive &&
        activeAnnouncement.enabled &&
        activeAnnouncement.position === "top" ? (
          <div
            data-studio-selectable="true"
            onClick={(e) => {
              e.stopPropagation();
              onStudioSelectBlock?.(null);
              onStudioSelectTab?.("ticker");
            }}
            className={`w-full cursor-pointer rounded-2xl transition-all ${
              studioActiveTab === "ticker"
                ? "ring-2 ring-rose-500 ring-offset-2 ring-offset-transparent"
                : "hover:ring-1 hover:ring-rose-500/60"
            }`}
          >
            <AnnouncementBanner
              announcement={activeAnnouncement}
              targetPosition="top"
              previewMode={contentPreviewMode}
              fullscreenDesktop={fullscreenDesktop}
              publicPage={publicPage}
            />
          </div>
        ) : (
          <AnnouncementBanner
            announcement={activeAnnouncement}
            targetPosition="top"
            previewMode={contentPreviewMode}
            fullscreenDesktop={fullscreenDesktop}
            publicPage={publicPage}
          />
        )}

        {showHeader && (
          <div
            data-studio-selectable={
              !publicPage && studioInteractive ? "true" : undefined
            }
            onClick={(e) => {
              if (publicPage || !studioInteractive) return;
              e.stopPropagation();
              onStudioSelectBlock?.(null);
              onStudioSelectTab?.("header");
            }}
            className={
              !publicPage && studioInteractive
                ? `w-full cursor-pointer rounded-2xl transition-all ${
                    studioActiveTab === "header"
                      ? "ring-2 ring-rose-500 ring-offset-4 ring-offset-transparent"
                      : "hover:ring-1 hover:ring-rose-500/45"
                  }`
                : "w-full"
            }
          >
            <PreviewHeaderSection
              username={username}
              activeName={activeName}
              initial={initial}
              bio={bio}
              avatarUrl={avatarUrl}
              avatarTransform={avatarTransform}
              headerLayout={headerLayout}
              frameShape={frameShape}
              headerBannerColor={headerBannerColor}
              announcementTopActive={announcementTopActive}
              announcementStyle={activeAnnouncement.style}
              showHandle={showHandle}
              showAvatar={showAvatar}
              showDisplayName={showDisplayName}
              showBio={showBio}
              showDetails={showDetails}
              avatarSize={avatarSize}
              avatarShape={avatarShape}
              avatarBorder={avatarBorder}
              avatarBorderWidth={avatarBorderWidth}
              titleStyle={titleStyle}
              titleLogoUrl={titleLogoUrl}
              titleLogoAlt={titleLogoAlt}
              showTitleLogo={showTitleLogo}
              titleLogoWidth={titleLogoWidth}
              titleLogoAlign={titleLogoAlign}
              altTitleFont={altTitleFont}
              customTitleColor={customTitleColor}
              details={details}
              previewMode={contentPreviewMode}
              fullscreenDesktop={fullscreenDesktop}
              publicPage={publicPage}
              palette={palette}
              bgTop={bgTop}
              textColor={textColor}
              isLightBg={isLightBg}
            />
          </div>
        )}

        <div
          data-studio-selectable={
            !publicPage && studioInteractive && activeSocials.length > 0
              ? "true"
              : undefined
          }
          onClick={(e) => {
            if (publicPage || !studioInteractive || activeSocials.length === 0)
              return;
            e.stopPropagation();
            onStudioSelectBlock?.(null);
            onStudioSelectTab?.("blocks");
          }}
          className={
            !publicPage && studioInteractive && activeSocials.length > 0
              ? "cursor-pointer rounded-full px-2 py-0.5 transition-all hover:ring-1 hover:ring-rose-500/50"
              : undefined
          }
        >
          <PreviewSocialsRow socials={activeSocials} publicPage={publicPage} />
        </div>

        {!publicPage &&
        studioInteractive &&
        activeAnnouncement.enabled &&
        activeAnnouncement.position === "below_header" ? (
          <div
            data-studio-selectable="true"
            onClick={(e) => {
              e.stopPropagation();
              onStudioSelectBlock?.(null);
              onStudioSelectTab?.("ticker");
            }}
            className={`w-full cursor-pointer rounded-2xl transition-all ${
              studioActiveTab === "ticker"
                ? "ring-2 ring-rose-500 ring-offset-2 ring-offset-transparent"
                : "hover:ring-1 hover:ring-rose-500/60"
            }`}
          >
            <AnnouncementBanner
              announcement={activeAnnouncement}
              targetPosition="below_header"
              previewMode={contentPreviewMode}
              fullscreenDesktop={fullscreenDesktop}
              publicPage={publicPage}
            />
          </div>
        ) : (
          <AnnouncementBanner
            announcement={activeAnnouncement}
            targetPosition="below_header"
            previewMode={contentPreviewMode}
            fullscreenDesktop={fullscreenDesktop}
            publicPage={publicPage}
          />
        )}

        <PreviewBlocksSection
          blocks={visibleBlocks}
          hasSocials={activeSocials.length > 0}
          highlightedBlockId={highlightedBlockId}
          buttonStyle={buttonStyle}
          btnShadow={btnShadow}
          btnShadowColor={btnShadowColor}
          cornerRadiusPx={cornerRadiusPx}
          radiusClass={radiusClass}
          textColor={textColor}
          btnBg={btnBg}
          btnText={btnText}
          isLightBg={isLightBg}
          publicPage={publicPage}
          studioInteractive={studioInteractive}
          selectedBlockId={selectedBlockId}
          onStudioSelectBlock={onStudioSelectBlock}
          onStudioMoveBlock={onStudioMoveBlock}
          onStudioCycleBlockLayout={onStudioCycleBlockLayout}
        />

        {!publicPage &&
        studioInteractive &&
        activeAnnouncement.enabled &&
        activeAnnouncement.position === "bottom" ? (
          <div
            data-studio-selectable="true"
            onClick={(e) => {
              e.stopPropagation();
              onStudioSelectBlock?.(null);
              onStudioSelectTab?.("ticker");
            }}
            className={`w-full cursor-pointer rounded-2xl transition-all ${
              studioActiveTab === "ticker"
                ? "ring-2 ring-rose-500 ring-offset-2 ring-offset-transparent"
                : "hover:ring-1 hover:ring-rose-500/60"
            }`}
          >
            <AnnouncementBanner
              announcement={activeAnnouncement}
              targetPosition="bottom"
              previewMode={contentPreviewMode}
              fullscreenDesktop={fullscreenDesktop}
              publicPage={publicPage}
            />
          </div>
        ) : (
          <AnnouncementBanner
            announcement={activeAnnouncement}
            targetPosition="bottom"
            previewMode={contentPreviewMode}
            fullscreenDesktop={fullscreenDesktop}
            publicPage={publicPage}
          />
        )}

        {publicPage ? (
          <Link
            href="/"
            className="mt-8 text-[11px] font-semibold opacity-60 hover:opacity-100 transition-opacity"
          >
            Made with CrowdUp.
          </Link>
        ) : (
          <p className="mt-[16px] text-[10.5px] font-semibold opacity-60">
            Made with CrowdUp.
          </p>
        )}
      </div>
    </div>
  );

  const useDarkFrostedBadge = Boolean(headerBannerColor) || !isLightBg;
  const frostedPillClass = `z-20 grid h-9 w-9 place-items-center rounded-full backdrop-blur-md border transition-transform ${
    useDarkFrostedBadge
      ? "bg-black/30 border-white/15 text-white"
      : "bg-black/5 border-black/10 text-[#111111]"
  }`;
  const brandBadgeSrc = useDarkFrostedBadge
    ? ASSETS.brand.symbolWhite
    : ASSETS.brand.symbolCranberry;

  const brandCornerBadge = publicPage ? (
    <Link
      href="/"
      aria-label="Powered by CrowdUp"
      className={`absolute top-3.5 left-3.5 ${frostedPillClass} hover:scale-105 active:scale-95`}
    >
      <img src={brandBadgeSrc} alt="CrowdUp" className="h-3.5 w-auto" />
    </Link>
  ) : (
    <span
      aria-hidden="true"
      className={`absolute top-3.5 left-3.5 ${frostedPillClass}`}
    >
      <img src={brandBadgeSrc} alt="" className="h-3.5 w-auto" />
    </span>
  );

  const shareTriggerButton = (
    <>
      {brandCornerBadge}
      {qrSettings.showShareButton ? (
        <button
          type="button"
          onClick={() => setFlipped(true)}
          aria-label="Share page"
          className={`absolute top-3.5 right-3.5 ${frostedPillClass} hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2`}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 15V3M7 8l5-5 5 5" />
            <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
          </svg>
        </button>
      ) : null}
    </>
  );

  const qrFaceBase = {
    username,
    displayName: activeName,
    qrSettings,
    bgStyle: isMediaWallpaper
      ? { backgroundColor: "transparent" }
      : wallpaperBgStyle,
    textColor,
    btnBg,
    btnText,
    buttonStyle,
    cornerRadiusPx,
    radiusClass,
    btnShadow,
    btnShadowColor,
    isLightBg,
    fontFamily: resolvedFontFamily,
  };

  if (publicPage) {
    return (
      <main
        className="relative min-h-screen w-full flex flex-col items-center overflow-x-hidden transition-colors duration-300"
        style={{
          ...wallpaperBgStyle,
          color: textColor,
          fontFamily: resolvedFontFamily,
        }}
      >
        <WallpaperMediaLayer
          wallpaperStyle={wallpaperStyle}
          wallpaperImageUrl={wallpaperImageUrl}
          wallpaperVideoUrl={wallpaperVideoUrl}
          wallpaperTransform={wallpaperTransform}
          headerBannerColor={headerBannerColor}
          bgTop={bgTop}
          fixed
        />
        <PreviewFlipContainer
          flipped={flipped}
          onCloseShare={() => setFlipped(false)}
          outerClassName="relative z-10 w-full max-w-[540px] flex-1 flex flex-col"
          faceClassName="rounded-3xl"
          useGridLayout
          shareTriggerButton={shareTriggerButton}
          screenContent={screenContent}
          qrFaceProps={{ ...qrFaceBase, compact: false }}
        />
      </main>
    );
  }

  const previewMediaLayer = (
    <WallpaperMediaLayer
      wallpaperStyle={wallpaperStyle}
      wallpaperImageUrl={wallpaperImageUrl}
      wallpaperVideoUrl={wallpaperVideoUrl}
      wallpaperTransform={wallpaperTransform}
      headerBannerColor={headerBannerColor}
      bgTop={bgTop}
    />
  );

  if (previewMode === "tablet") {
    return (
      <div className="flex w-full max-w-full justify-center select-none">
        <div
          className="relative w-[460px] max-w-full h-[min(660px,calc(100dvh-210px))] rounded-[28px] bg-[#17110f] p-[11px]"
          style={{
            boxShadow:
              "0 30px 60px -24px rgba(15, 23, 42, 0.55), inset 0 0 0 1.5px #3a2c29",
          }}
        >
          <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-2 h-2 bg-[#2d2422] rounded-full z-20 pointer-events-none" />
          <PreviewFlipContainer
            flipped={flipped}
            onCloseShare={() => setFlipped(false)}
            outerClassName="relative h-full w-full overflow-hidden rounded-[19px]"
            faceClassName="rounded-[19px]"
            wallpaperMediaLayer={previewMediaLayer}
            shareTriggerButton={shareTriggerButton}
            screenContent={screenContent}
            qrFaceProps={{ ...qrFaceBase, compact: false }}
          />
        </div>
      </div>
    );
  }

  if (previewMode === "desktop") {
    return (
      <div className="flex w-full max-w-full justify-center select-none">
        <div
          className={`overflow-hidden rounded-[18px] border border-border-default bg-surface-card shadow-xl ${
            fullscreenDesktop
              ? "w-[680px] max-w-full h-[min(640px,calc(100dvh-210px))] flex flex-col"
              : "w-full max-w-[300px] h-[min(520px,calc(100vh-140px))] flex flex-col"
          }`}
        >
          <div className="flex items-center gap-2 border-b border-border-subtle bg-surface-panel px-3 py-2 shrink-0">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-border-default" />
              <span className="h-2 w-2 rounded-full bg-border-default" />
              <span className="h-2 w-2 rounded-full bg-border-default" />
            </div>
            <div className="flex-1 truncate rounded-md bg-surface-card border border-border-subtle px-2 py-0.5 text-center font-mono text-[10px] text-text-muted">
              crowdup.bio/{username || "username"}
            </div>
          </div>
          <PreviewFlipContainer
            flipped={flipped}
            onCloseShare={() => setFlipped(false)}
            outerClassName="relative flex-1 min-h-0 overflow-hidden rounded-b-[16px]"
            faceClassName="rounded-b-[16px]"
            wallpaperMediaLayer={previewMediaLayer}
            shareTriggerButton={shareTriggerButton}
            screenContent={screenContent}
            qrFaceProps={{ ...qrFaceBase, compact: !fullscreenDesktop }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full justify-center select-none">
      <div
        className="relative w-[260px] h-[min(540px,calc(100vh-120px))] rounded-[40px] bg-[#17110f] p-[9px]"
        style={{
          boxShadow:
            "0 30px 60px -24px rgba(92, 15, 27, 0.45), inset 0 0 0 1.5px #3a2c29",
        }}
      >
        <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-[72px] h-[20px] bg-[#17110f] rounded-full z-20 pointer-events-none" />
        <PreviewFlipContainer
          flipped={flipped}
          onCloseShare={() => setFlipped(false)}
          outerClassName="relative h-full w-full overflow-hidden rounded-[34px]"
          faceClassName="rounded-[34px]"
          wallpaperMediaLayer={previewMediaLayer}
          shareTriggerButton={shareTriggerButton}
          screenContent={screenContent}
          qrFaceProps={{ ...qrFaceBase, compact: true }}
        />
      </div>
    </div>
  );
}
