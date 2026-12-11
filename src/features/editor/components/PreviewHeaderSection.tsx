"use client";

import { useState } from "react";
import { getPageFontFamily } from "@/lib/pageFonts";
import type {
  AdditionalProfileDetails,
  AnnouncementStyle,
  AvatarBorder,
  AvatarShape,
  AvatarSize,
  HeaderLayout,
  LogoAlignment,
} from "@/features/editor/types";
import type { ThemePalette } from "@/features/editor/data/previewPalettes";
import { ProHeaderLayouts } from "@/features/editor/components/ProHeaderLayouts";
import { StandardHeaderLayouts } from "@/features/editor/components/StandardHeaderLayouts";

const PRO_HEADER_LAYOUTS = new Set<HeaderLayout>([
  "frosted",
  "cinema",
  "floating_dock",
  "glass_banner",
  "gallery_frame",
  "mesh_glow",
  "prism_glass",
  "halo_blur",
  "velvet_fade",
  "obsidian_glass",
]);

interface PreviewHeaderSectionProps {
  username: string;
  activeName: string;
  initial: string;
  bio: string;
  avatarUrl?: string | null;
  avatarTransform: { zoom: number; offsetX: number; offsetY: number };
  headerLayout: HeaderLayout;
  frameShape: "arch" | "squircle" | "capsule" | "seal" | "prism";
  headerBannerColor: string;
  announcementTopActive: boolean;
  announcementStyle: AnnouncementStyle;
  showHandle: boolean;
  showAvatar: boolean;
  showDisplayName: boolean;
  showBio: boolean;
  showDetails: boolean;
  avatarSize: AvatarSize;
  avatarShape: AvatarShape;
  avatarBorder: AvatarBorder;
  avatarBorderWidth: number;
  titleStyle: "text" | "logo";
  titleLogoUrl: string | null;
  titleLogoAlt: string;
  showTitleLogo: boolean;
  titleLogoWidth: number;
  titleLogoAlign: LogoAlignment;
  altTitleFont: boolean;
  customTitleColor?: string;
  details?: AdditionalProfileDetails;
  previewMode: "mobile" | "desktop";
  fullscreenDesktop: boolean;
  publicPage: boolean;
  palette: ThemePalette;
  bgTop: string;
  textColor: string;
  isLightBg: boolean;
}

export function PreviewHeaderSection({
  username,
  activeName,
  initial,
  bio,
  avatarUrl,
  avatarTransform,
  headerLayout,
  frameShape,
  headerBannerColor,
  announcementTopActive,
  announcementStyle,
  showHandle,
  showAvatar,
  showDisplayName,
  showBio,
  showDetails,
  avatarSize,
  avatarShape,
  avatarBorder,
  avatarBorderWidth,
  titleStyle,
  titleLogoUrl,
  titleLogoAlt,
  showTitleLogo,
  titleLogoWidth,
  titleLogoAlign,
  altTitleFont,
  customTitleColor,
  details,
  previewMode,
  fullscreenDesktop,
  publicPage,
  palette,
  bgTop,
  textColor,
  isLightBg,
}: PreviewHeaderSectionProps) {
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);
  const logoFailed = Boolean(titleLogoUrl && failedLogoUrl === titleLogoUrl);

  const safeWebsiteUrl = (() => {
    const raw = details?.showWebsite ? details.website.trim() : "";
    if (!raw) return null;
    const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return {
          href: parsed.toString(),
          label: parsed.hostname.replace(/^www\./, ""),
        };
      }
      return null;
    } catch {
      return null;
    }
  })();

  const metaParts = showDetails
    ? [
        details?.showDesignation && details.designation.trim()
          ? details.designation.trim()
          : null,
        details?.showCompany && details.company.trim()
          ? details.company.trim()
          : null,
        details?.showCategory && details.category.trim()
          ? details.category.trim()
          : null,
        details?.showLocation && details.location.trim()
          ? details.location.trim()
          : null,
        details?.showPronouns && details.pronouns.trim()
          ? details.pronouns.trim()
          : null,
      ].filter((v): v is string => Boolean(v))
    : [];

  const badgeLabel =
    showDetails && details?.badgeEnabled ? details.badgeLabel : null;

  const avatarDimClass =
    avatarSize === "sm"
      ? "h-[56px] w-[56px] text-[22px]"
      : avatarSize === "lg"
        ? "h-[88px] w-[88px] text-[34px]"
        : "h-[72px] w-[72px] text-[30px]";

  const avatarRadiusClass =
    avatarShape === "rounded"
      ? "rounded-[18px]"
      : avatarShape === "square"
        ? "rounded-[6px]"
        : "rounded-full";

  const avatarBorderStyle: React.CSSProperties =
    avatarBorder === "solid"
      ? { boxShadow: `0 0 0 ${avatarBorderWidth}px ${textColor}` }
      : avatarBorder === "gradient"
        ? {
            backgroundImage: `linear-gradient(135deg, ${headerBannerColor}, #E23744)`,
            padding: `${avatarBorderWidth}px`,
          }
        : {};

  const fullBleedTop =
    announcementTopActive &&
    (announcementStyle === "marquee" || announcementStyle === "banner")
      ? "-mt-3"
      : announcementTopActive
        ? ""
        : publicPage
          ? "-mt-10 sm:-mt-14"
          : previewMode === "desktop"
            ? fullscreenDesktop
              ? "-mt-8"
              : "-mt-6"
            : "-mt-[44px]";

  const fullBleedSide = publicPage
    ? "-mx-5 sm:-mx-6"
    : previewMode === "desktop"
      ? fullscreenDesktop
        ? "-mx-8"
        : "-mx-[18px]"
      : "-mx-[16px]";

  const avatarImgStyle: React.CSSProperties = {
    transform: `translate(${avatarTransform.offsetX}%, ${avatarTransform.offsetY}%) scale(${avatarTransform.zoom})`,
    transformOrigin: "center",
  };

  const logoAlignClass =
    titleLogoAlign === "left"
      ? "mr-auto"
      : titleLogoAlign === "right"
        ? "ml-auto"
        : "mx-auto";

  const titleNode = !showDisplayName ? null : titleStyle === "logo" &&
    titleLogoUrl &&
    !logoFailed ? (
    showTitleLogo ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={titleLogoUrl}
        alt={titleLogoAlt.trim() || activeName}
        onError={() => setFailedLogoUrl(titleLogoUrl)}
        className={`${logoAlignClass} max-h-[36px] object-contain`}
        style={{
          width: `${Math.min(titleLogoWidth, fullscreenDesktop ? 180 : 155)}px`,
        }}
      />
    ) : null
  ) : (
    <div className="inline-flex flex-wrap items-center justify-center gap-1.5">
      <p
        className="text-[17px] font-bold tracking-[-0.02em]"
        style={{
          color: customTitleColor ?? textColor,
          fontFamily: altTitleFont
            ? getPageFontFamily("Playfair Display")
            : undefined,
        }}
      >
        {activeName}
      </p>
      {badgeLabel && (
        <span className="rounded-full border border-current/25 bg-current/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider opacity-85">
          {badgeLabel}
        </span>
      )}
    </div>
  );

  const bioTrimmed = showBio ? bio.trim() : "";
  const detailsBlock =
    showDetails && (metaParts.length > 0 || safeWebsiteUrl) ? (
      <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[10.5px] opacity-75">
        {metaParts.map((part, idx) => (
          <span key={idx}>
            {idx > 0 ? "Â· " : ""}
            {part}
          </span>
        ))}
        {safeWebsiteUrl && (
          <span className="underline underline-offset-2">
            {metaParts.length > 0 ? "Â· " : ""}
            {safeWebsiteUrl.label}
          </span>
        )}
      </div>
    ) : null;

  const sharedProps = {
    username,
    activeName,
    initial,
    bio,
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
    isLightBg,
    fullBleedTop,
    fullBleedSide,
    titleNode,
    detailsBlock,
  };

  if (PRO_HEADER_LAYOUTS.has(headerLayout)) {
    return <ProHeaderLayouts {...sharedProps} />;
  }
  return <StandardHeaderLayouts {...sharedProps} />;
}
