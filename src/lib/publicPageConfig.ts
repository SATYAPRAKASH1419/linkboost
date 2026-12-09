import {
  INITIAL_BLOCKS,
  INITIAL_SOCIALS,
} from "@/components/dashboard/editor/constants";
import { DEFAULT_ANNOUNCEMENT_SETTINGS } from "@/components/dashboard/editor/tabs/announcement/announcementConstants";
import {
  DEFAULT_ADDITIONAL_DETAILS,
  DEFAULT_AVATAR_TRANSFORM,
} from "@/components/dashboard/editor/tabs/header-bio/headerBioConstants";
import { createDefaultHeaderBioSettings } from "@/components/dashboard/editor/tabs/header-bio/headerBioLogic";
import { DEFAULT_QR_SETTINGS } from "@/components/dashboard/editor/qr/qrConstants";
import {
  DEFAULT_WALLPAPER_OPTIONS,
  DEFAULT_WALLPAPER_TRANSFORM,
} from "@/components/dashboard/editor/panels/themeConstants";
import type {
  AnnouncementSettings,
  ButtonStyle,
  CornerIdx,
  CornerStyle,
  EditorBlock,
  HeaderBioSettings,
  PageThemeId,
  QrCodeSettings,
  ShadowStyle,
  SocialLinkItem,
  SocialPlatform,
  WallpaperStyle,
  WallpaperCustomOptions,
  WallpaperTransform,
} from "@/components/dashboard/editor/types";

export interface SavedPageConfig {
  headerBio: HeaderBioSettings;
  announcement: AnnouncementSettings;
  blocks: EditorBlock[];
  socials: SocialLinkItem[];
  selectedTheme: PageThemeId;
  wallpaperStyle: WallpaperStyle;
  wallpaperImageUrl?: string | null;
  wallpaperVideoUrl?: string | null;
  wallpaperTransform?: WallpaperTransform;
  wallpaperOptions?: Partial<WallpaperCustomOptions>;
  bgColor: string;
  buttonStyle: ButtonStyle;
  cornerIdx: CornerIdx;
  btnShadow: ShadowStyle;
  btnShadowColor?: string;
  btnColor: string;
  btnTextColor: string;
  pageFont: string;
  pageTextColor: string;
  qrSettings?: QrCodeSettings;
}

export interface ProfileRecord {
  id?: string;
  username: string;
  display_name?: string | null;
  bio?: string | null;
  category?: string | null;
  social_links?: Array<{
    id?: string;
    platform?: string;
    url?: string;
    label?: string;
  }> | null;
  store_items?: Array<{
    id?: string;
    type?: string;
    title?: string;
    url?: string;
    price?: string;
    description?: string;
  }> | null;
  page_config?: Partial<SavedPageConfig> | null;
}

export interface PublicPageRenderData {
  username: string;
  headerBio: HeaderBioSettings;
  announcement: AnnouncementSettings;
  blocks: EditorBlock[];
  socials: SocialLinkItem[];
  themeId: PageThemeId;
  wallpaperStyle: WallpaperStyle;
  wallpaperImageUrl?: string | null;
  wallpaperVideoUrl?: string | null;
  wallpaperTransform: WallpaperTransform;
  wallpaperOptions: WallpaperCustomOptions;
  buttonStyle: ButtonStyle;
  cornerStyle: CornerStyle;
  cornerIdx: CornerIdx;
  btnShadow: ShadowStyle;
  btnShadowColor?: string;
  customBgColor?: string;
  customBtnColor?: string;
  customBtnTextColor?: string;
  customPageTextColor?: string;
  customPageFont?: string;
  qrSettings: QrCodeSettings;
  hasSavedConfig: boolean;
}

function cornerStyleFromIdx(idx: CornerIdx): CornerStyle {
  return idx >= 3 ? "pill" : "rounded";
}

function mapOnboardingSocials(
  socialLinks: ProfileRecord["social_links"],
): SocialLinkItem[] {
  if (!Array.isArray(socialLinks) || socialLinks.length === 0) {
    return INITIAL_SOCIALS;
  }

  const byPlatform = new Map<SocialPlatform, string>();
  for (const item of socialLinks) {
    const rawPlatform = item.platform?.toLowerCase();
    const url = item.url?.trim() ?? "";
    if (!url) continue;
    if (rawPlatform === "instagram") byPlatform.set("instagram", url);
    else if (rawPlatform === "youtube") byPlatform.set("youtube", url);
    else if (rawPlatform === "twitter" || rawPlatform === "x")
      byPlatform.set("x", url);
    else if (rawPlatform === "other" || rawPlatform === "website")
      byPlatform.set("website", url);
  }

  if (byPlatform.size === 0) {
    return INITIAL_SOCIALS;
  }

  return INITIAL_SOCIALS.map((base) => {
    const url = byPlatform.get(base.id);
    return {
      ...base,
      url: url ?? base.url,
      enabled: Boolean(url),
    };
  });
}

function mapOnboardingBlocks(
  storeItems: ProfileRecord["store_items"],
): EditorBlock[] {
  if (!Array.isArray(storeItems) || storeItems.length === 0) {
    return INITIAL_BLOCKS;
  }

  return storeItems
    .filter((item) => Boolean(item.title?.trim()))
    .map((item, idx) => {
      const isProduct = item.type === "product" || item.type === "service";
      return {
        id: item.id || `onboarding-block-${idx}`,
        type: isProduct ? "product_card" : "link",
        layout: "classic",
        title: item.title!.trim(),
        subtitle:
          item.description?.trim() ||
          (item.url ? item.url.replace(/^https?:\/\//, "") : "Featured link"),
        url: item.url?.trim() || undefined,
        price: item.price?.trim() || undefined,
        clicks: 0,
        enabled: true,
      };
    });
}

export function buildPublicPageData(
  profile: ProfileRecord,
): PublicPageRenderData {
  const username = profile.username;
  const displayName = profile.display_name?.trim() || username;
  const bio = profile.bio?.trim() || "";
  const saved = profile.page_config;

  const defaultHeaderBio = createDefaultHeaderBioSettings(displayName, bio);
  if (profile.category?.trim()) {
    defaultHeaderBio.details = {
      ...defaultHeaderBio.details,
      category: profile.category.trim(),
      showCategory: true,
    };
  }

  if (saved && typeof saved === "object") {
    const mergedHeaderBio: HeaderBioSettings = {
      ...defaultHeaderBio,
      ...(saved.headerBio ?? {}),
      avatarTransform: {
        ...DEFAULT_AVATAR_TRANSFORM,
        ...(saved.headerBio?.avatarTransform ?? {}),
      },
      details: {
        ...DEFAULT_ADDITIONAL_DETAILS,
        ...(saved.headerBio?.details ?? {}),
      },
    };

    const mergedAnnouncement: AnnouncementSettings = {
      ...DEFAULT_ANNOUNCEMENT_SETTINGS,
      ...(saved.announcement ?? {}),
    };

    const cornerIdx: CornerIdx =
      saved.cornerIdx === 0 ||
      saved.cornerIdx === 1 ||
      saved.cornerIdx === 2 ||
      saved.cornerIdx === 3
        ? saved.cornerIdx
        : 2;

    return {
      username,
      headerBio: mergedHeaderBio,
      announcement: mergedAnnouncement,
      blocks: Array.isArray(saved.blocks)
        ? saved.blocks
        : mapOnboardingBlocks(profile.store_items),
      socials: Array.isArray(saved.socials)
        ? saved.socials
        : mapOnboardingSocials(profile.social_links),
      themeId: saved.selectedTheme ?? "porcelain",
      wallpaperStyle: saved.wallpaperStyle ?? "fill",
      wallpaperImageUrl: saved.wallpaperImageUrl ?? null,
      wallpaperVideoUrl: saved.wallpaperVideoUrl ?? null,
      wallpaperTransform: {
        ...DEFAULT_WALLPAPER_TRANSFORM,
        ...(saved.wallpaperTransform ?? {}),
      },
      wallpaperOptions: {
        ...DEFAULT_WALLPAPER_OPTIONS,
        ...(saved.wallpaperOptions ?? {}),
      },
      buttonStyle: saved.buttonStyle ?? "filled",
      cornerStyle: cornerStyleFromIdx(cornerIdx),
      cornerIdx,
      btnShadow: saved.btnShadow ?? "none",
      btnShadowColor: saved.btnShadowColor,
      customBgColor: saved.bgColor,
      customBtnColor: saved.btnColor,
      customBtnTextColor: saved.btnTextColor,
      customPageTextColor: saved.pageTextColor,
      customPageFont: saved.pageFont,
      qrSettings: {
        ...DEFAULT_QR_SETTINGS,
        ...(saved.qrSettings ?? {}),
      },
      hasSavedConfig: true,
    };
  }

  return {
    username,
    headerBio: defaultHeaderBio,
    announcement: DEFAULT_ANNOUNCEMENT_SETTINGS,
    blocks: mapOnboardingBlocks(profile.store_items),
    socials: mapOnboardingSocials(profile.social_links),
    themeId: "porcelain",
    wallpaperStyle: "fill",
    wallpaperTransform: DEFAULT_WALLPAPER_TRANSFORM,
    wallpaperOptions: DEFAULT_WALLPAPER_OPTIONS,
    buttonStyle: "filled",
    cornerStyle: "rounded",
    cornerIdx: 2,
    btnShadow: "none",
    btnShadowColor: "#18181B",
    qrSettings: DEFAULT_QR_SETTINGS,
    hasSavedConfig: false,
  };
}
