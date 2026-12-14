import { DEFAULT_SOCIAL_SLOTS } from "@/features/editor/data/constants";
import { DEFAULT_ANNOUNCEMENT_SETTINGS } from "@/features/editor/data/announcementConstants";
import {
  DEFAULT_ADDITIONAL_DETAILS,
  DEFAULT_AVATAR_TRANSFORM,
} from "@/features/editor/data/headerBioConstants";
import { createDefaultHeaderBioSettings } from "@/features/editor/data/headerBioLogic";
import { DEFAULT_QR_SETTINGS } from "@/features/editor/data/qrConstants";
import {
  DEFAULT_WALLPAPER_OPTIONS,
  DEFAULT_WALLPAPER_TRANSFORM,
} from "@/features/editor/data/themeConstants";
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
} from "@/features/editor/types";

export const CURRENT_PAGE_SCHEMA_VERSION = 1;

export interface SavedPageConfig {
  schemaVersion?: number;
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
  schemaVersion: number;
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
    return [];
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
    return [];
  }

  return DEFAULT_SOCIAL_SLOTS.map((base) => {
    const url = byPlatform.get(base.id);
    return {
      ...base,
      url: url ?? "",
      enabled: Boolean(url),
    };
  });
}

function mapOnboardingBlocks(
  storeItems: ProfileRecord["store_items"],
): EditorBlock[] {
  if (!Array.isArray(storeItems) || storeItems.length === 0) {
    return [];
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

/**
 * Normalizes and migrates any persisted `page_config` JSON to the current schema version.
 * Add versioned transforms here whenever `SavedPageConfig` structure evolves.
 */
export function migratePageConfig(
  raw: unknown,
): Partial<SavedPageConfig> | null {
  if (!raw || typeof raw !== "object") return null;
  const config = raw as Partial<SavedPageConfig>;
  const version =
    typeof config.schemaVersion === "number" ? config.schemaVersion : 1;

  return {
    ...config,
    schemaVersion: Math.max(version, CURRENT_PAGE_SCHEMA_VERSION),
  };
}

/**
 * Merges a partial `SavedPageConfig` patch onto an existing `PublicPageRenderData`,
 * preserving defaults for nested objects (`headerBio`, `announcement`, `wallpaper*`, `qrSettings`).
 */
export function mergePageConfigDefaults(
  base: PublicPageRenderData,
  patch: Partial<SavedPageConfig>,
): PublicPageRenderData {
  const cornerIdx: CornerIdx =
    patch.cornerIdx === 0 ||
    patch.cornerIdx === 1 ||
    patch.cornerIdx === 2 ||
    patch.cornerIdx === 3
      ? patch.cornerIdx
      : base.cornerIdx;

  return {
    ...base,
    schemaVersion:
      typeof patch.schemaVersion === "number"
        ? patch.schemaVersion
        : base.schemaVersion,
    blocks: Array.isArray(patch.blocks) ? patch.blocks : base.blocks,
    socials: Array.isArray(patch.socials) ? patch.socials : base.socials,
    themeId: patch.selectedTheme ?? base.themeId,
    wallpaperStyle: patch.wallpaperStyle ?? base.wallpaperStyle,
    wallpaperImageUrl:
      patch.wallpaperImageUrl !== undefined
        ? patch.wallpaperImageUrl
        : base.wallpaperImageUrl,
    wallpaperVideoUrl:
      patch.wallpaperVideoUrl !== undefined
        ? patch.wallpaperVideoUrl
        : base.wallpaperVideoUrl,
    wallpaperTransform: {
      ...DEFAULT_WALLPAPER_TRANSFORM,
      ...base.wallpaperTransform,
      ...(patch.wallpaperTransform ?? {}),
    },
    wallpaperOptions: {
      ...DEFAULT_WALLPAPER_OPTIONS,
      ...base.wallpaperOptions,
      ...(patch.wallpaperOptions ?? {}),
    },
    buttonStyle: patch.buttonStyle ?? base.buttonStyle,
    cornerStyle: cornerStyleFromIdx(cornerIdx),
    cornerIdx,
    btnShadow: patch.btnShadow ?? base.btnShadow,
    btnShadowColor: patch.btnShadowColor ?? base.btnShadowColor,
    customBgColor: patch.bgColor ?? base.customBgColor,
    customBtnColor: patch.btnColor ?? base.customBtnColor,
    customBtnTextColor: patch.btnTextColor ?? base.customBtnTextColor,
    customPageTextColor: patch.pageTextColor ?? base.customPageTextColor,
    customPageFont: patch.pageFont ?? base.customPageFont,
    headerBio: patch.headerBio
      ? {
          ...base.headerBio,
          ...patch.headerBio,
          avatarTransform: {
            ...DEFAULT_AVATAR_TRANSFORM,
            ...base.headerBio.avatarTransform,
            ...(patch.headerBio.avatarTransform ?? {}),
          },
          details: {
            ...DEFAULT_ADDITIONAL_DETAILS,
            ...base.headerBio.details,
            ...(patch.headerBio.details ?? {}),
          },
        }
      : base.headerBio,
    announcement: patch.announcement
      ? {
          ...DEFAULT_ANNOUNCEMENT_SETTINGS,
          ...base.announcement,
          ...patch.announcement,
        }
      : base.announcement,
    qrSettings: patch.qrSettings
      ? {
          ...DEFAULT_QR_SETTINGS,
          ...base.qrSettings,
          ...patch.qrSettings,
        }
      : base.qrSettings,
  };
}

export function buildPublicPageData(
  profile: ProfileRecord,
): PublicPageRenderData {
  const username = profile.username;
  const displayName = profile.display_name?.trim() || username;
  const bio = profile.bio?.trim() || "";
  const saved = migratePageConfig(profile.page_config);

  const defaultHeaderBio = createDefaultHeaderBioSettings(displayName, bio);
  if (profile.category?.trim()) {
    defaultHeaderBio.details = {
      ...defaultHeaderBio.details,
      category: profile.category.trim(),
      showCategory: true,
    };
  }

  const baseData: PublicPageRenderData = {
    schemaVersion: CURRENT_PAGE_SCHEMA_VERSION,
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

  if (saved) {
    return {
      ...mergePageConfigDefaults(baseData, saved),
      hasSavedConfig: true,
    };
  }

  return baseData;
}
