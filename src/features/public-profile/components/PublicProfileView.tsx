"use client";

import { useEffect, useState } from "react";
import { EditorPhonePreview } from "@/features/editor/components/EditorPhonePreview";
import { DEFAULT_ANNOUNCEMENT_SETTINGS } from "@/features/editor/data/announcementConstants";
import {
  DEFAULT_ADDITIONAL_DETAILS,
  DEFAULT_AVATAR_TRANSFORM,
} from "@/features/editor/data/headerBioConstants";
import { DEFAULT_QR_SETTINGS } from "@/features/editor/data/qrConstants";
import {
  DEFAULT_WALLPAPER_OPTIONS,
  DEFAULT_WALLPAPER_TRANSFORM,
} from "@/features/editor/data/themeConstants";
import type {
  AnnouncementSettings,
  HeaderBioSettings,
  QrCodeSettings,
} from "@/features/editor/types";
import type {
  PublicPageRenderData,
  SavedPageConfig,
} from "@/lib/publicPageConfig";

interface PublicProfileViewProps {
  initialData: PublicPageRenderData;
}

export function PublicProfileView({ initialData }: PublicProfileViewProps) {
  const [data, setData] = useState<PublicPageRenderData>(initialData);

  // If DB doesn't have a saved `page_config` yet, hydrate any local editor edits
  // when the creator previews their public URL from the same browser.
  useEffect(() => {
    if (initialData.hasSavedConfig) return;

    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const pageRaw = window.localStorage.getItem(
          `crowdup:page-config:${initialData.username}`,
        );
        const headerRaw = window.localStorage.getItem(
          `crowdup:header-bio:${initialData.username}`,
        );
        const announcementRaw = window.localStorage.getItem(
          `crowdup:announcement:${initialData.username}`,
        );
        const qrRaw = window.localStorage.getItem(
          `crowdup:qr:${initialData.username}`,
        );

        if (!pageRaw && !headerRaw && !announcementRaw && !qrRaw) return;

        setData((prev) => {
          let next = { ...prev };

          if (pageRaw) {
            const parsed = JSON.parse(pageRaw) as Partial<SavedPageConfig>;
            next = {
              ...next,
              blocks: Array.isArray(parsed.blocks)
                ? parsed.blocks
                : next.blocks,
              socials: Array.isArray(parsed.socials)
                ? parsed.socials
                : next.socials,
              themeId: parsed.selectedTheme ?? next.themeId,
              wallpaperStyle: parsed.wallpaperStyle ?? next.wallpaperStyle,
              wallpaperImageUrl:
                parsed.wallpaperImageUrl ?? next.wallpaperImageUrl,
              wallpaperVideoUrl:
                parsed.wallpaperVideoUrl ?? next.wallpaperVideoUrl,
              wallpaperTransform: {
                ...DEFAULT_WALLPAPER_TRANSFORM,
                ...(parsed.wallpaperTransform ?? next.wallpaperTransform),
              },
              wallpaperOptions: {
                ...DEFAULT_WALLPAPER_OPTIONS,
                ...(parsed.wallpaperOptions ?? next.wallpaperOptions),
              },
              buttonStyle: parsed.buttonStyle ?? next.buttonStyle,
              cornerStyle:
                parsed.cornerIdx !== undefined && parsed.cornerIdx >= 3
                  ? "pill"
                  : parsed.cornerIdx !== undefined
                    ? "rounded"
                    : next.cornerStyle,
              cornerIdx: parsed.cornerIdx ?? next.cornerIdx,
              btnShadow: parsed.btnShadow ?? next.btnShadow,
              btnShadowColor: parsed.btnShadowColor ?? next.btnShadowColor,
              customBgColor: parsed.bgColor ?? next.customBgColor,
              customBtnColor: parsed.btnColor ?? next.customBtnColor,
              customBtnTextColor:
                parsed.btnTextColor ?? next.customBtnTextColor,
              customPageTextColor:
                parsed.pageTextColor ?? next.customPageTextColor,
              customPageFont: parsed.pageFont ?? next.customPageFont,
            };
            if (parsed.headerBio) {
              next.headerBio = {
                ...next.headerBio,
                ...parsed.headerBio,
                avatarTransform: {
                  ...DEFAULT_AVATAR_TRANSFORM,
                  ...(parsed.headerBio.avatarTransform ?? {}),
                },
                details: {
                  ...DEFAULT_ADDITIONAL_DETAILS,
                  ...(parsed.headerBio.details ?? {}),
                },
              };
            }
            if (parsed.announcement) {
              next.announcement = {
                ...DEFAULT_ANNOUNCEMENT_SETTINGS,
                ...parsed.announcement,
              };
            }
            if (parsed.qrSettings) {
              next.qrSettings = {
                ...DEFAULT_QR_SETTINGS,
                ...parsed.qrSettings,
              };
            }
          }

          if (headerRaw && !pageRaw) {
            const parsedHeader = JSON.parse(
              headerRaw,
            ) as Partial<HeaderBioSettings>;
            next.headerBio = {
              ...next.headerBio,
              ...parsedHeader,
              avatarTransform: {
                ...DEFAULT_AVATAR_TRANSFORM,
                ...(parsedHeader.avatarTransform ?? {}),
              },
              details: {
                ...DEFAULT_ADDITIONAL_DETAILS,
                ...(parsedHeader.details ?? {}),
              },
            };
          }

          if (announcementRaw && !pageRaw) {
            const parsedAnnouncement = JSON.parse(
              announcementRaw,
            ) as Partial<AnnouncementSettings>;
            next.announcement = {
              ...DEFAULT_ANNOUNCEMENT_SETTINGS,
              ...parsedAnnouncement,
            };
          }

          if (qrRaw && !pageRaw) {
            const parsedQr = JSON.parse(qrRaw) as Partial<QrCodeSettings>;
            next.qrSettings = {
              ...DEFAULT_QR_SETTINGS,
              ...parsedQr,
            };
          }

          return next;
        });
      } catch {
        // Ignore malformed localStorage entries
      }
    });

    return () => {
      cancelled = true;
    };
  }, [initialData]);

  return (
    <EditorPhonePreview
      publicPage={true}
      username={data.username}
      displayName={data.headerBio.displayName}
      bio={data.headerBio.bio}
      avatarUrl={data.headerBio.avatarUrl}
      avatarTransform={data.headerBio.avatarTransform}
      headerLayout={data.headerBio.headerLayout}
      frameShape={data.headerBio.frameShape}
      headerBannerColor={data.headerBio.headerBannerColor}
      announcement={data.announcement}
      showHandle={data.headerBio.showHandle}
      showHeader={data.headerBio.showHeader}
      showAvatar={data.headerBio.showAvatar}
      showDisplayName={data.headerBio.showDisplayName}
      showBio={data.headerBio.showBio}
      showDetails={data.headerBio.showDetails}
      avatarSize={data.headerBio.avatarSize}
      avatarShape={data.headerBio.avatarShape}
      avatarBorder={data.headerBio.avatarBorder}
      avatarBorderWidth={data.headerBio.avatarBorderWidth}
      titleStyle={data.headerBio.titleStyle}
      titleLogoUrl={data.headerBio.titleLogoUrl}
      titleLogoAlt={data.headerBio.titleLogoAlt}
      showTitleLogo={data.headerBio.showTitleLogo}
      titleLogoWidth={data.headerBio.titleLogoWidth}
      titleLogoAlign={data.headerBio.titleLogoAlign}
      altTitleFont={data.headerBio.altTitleFont}
      customTitleColor={data.headerBio.titleColor}
      details={data.headerBio.details}
      themeId={data.themeId}
      wallpaperStyle={data.wallpaperStyle}
      wallpaperImageUrl={data.wallpaperImageUrl}
      wallpaperVideoUrl={data.wallpaperVideoUrl}
      wallpaperTransform={data.wallpaperTransform}
      wallpaperOptions={data.wallpaperOptions}
      buttonStyle={data.buttonStyle}
      cornerStyle={data.cornerStyle}
      cornerIdx={data.cornerIdx}
      btnShadow={data.btnShadow}
      btnShadowColor={data.btnShadowColor}
      blocks={data.blocks}
      socials={data.socials}
      customBgColor={data.customBgColor}
      customBtnColor={data.customBtnColor}
      customBtnTextColor={data.customBtnTextColor}
      customPageTextColor={data.customPageTextColor}
      customPageFont={data.customPageFont}
      qrSettings={data.qrSettings}
    />
  );
}
