import type { HeaderBioSettings } from "@/features/editor/types";
import {
  DEFAULT_ADDITIONAL_DETAILS,
  DEFAULT_AVATAR_TRANSFORM,
} from "@/features/editor/data/headerBioConstants";

/**
 * Creates a default HeaderBioSettings object for a creator profile.
 */
export function createDefaultHeaderBioSettings(
  displayName = "",
  bio = "",
): HeaderBioSettings {
  return {
    displayName,
    bio,
    avatarUrl: null,
    avatarTransform: DEFAULT_AVATAR_TRANSFORM,
    headerLayout: "classic",
    frameShape: "arch",
    headerBannerColor: "#5C0F1B",
    showHandle: false,
    showHeader: true,
    showAvatar: true,
    showDisplayName: true,
    showBio: true,
    showDetails: true,
    avatarSize: "md",
    avatarShape: "circle",
    avatarBorder: "none",
    avatarBorderWidth: 2,
    titleStyle: "text",
    titleLogoUrl: null,
    titleLogoAlt: "",
    showTitleLogo: true,
    titleLogoWidth: 130,
    titleLogoAlign: "center",
    altTitleFont: false,
    titleColor: "#18181B",
    details: { ...DEFAULT_ADDITIONAL_DETAILS },
  };
}

/**
 * Validates whether a user-entered website string is a valid HTTP(S) URL.
 */
export function isValidWebsiteUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    return (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      parsed.hostname.includes(".")
    );
  } catch {
    return false;
  }
}
