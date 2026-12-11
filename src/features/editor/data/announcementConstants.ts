import { ensureHttpUrl } from "@/lib/format";
import type {
  AnnouncementBadge,
  AnnouncementPosition,
  AnnouncementSettings,
  AnnouncementStyle,
} from "@/features/editor/types";

export const DEFAULT_ANNOUNCEMENT_SETTINGS: AnnouncementSettings = {
  enabled: false,
  style: "marquee",
  position: "top",
  text: "NEW DROP Â· NEW ARRIVAL IS HERE Â·",
  badge: "none",
  ctaLabel: "",
  ctaUrl: "",
  bgColor: "#18181B",
  bgGradient: null,
  textColor: "#FFFFFF",
  align: "center",
  scheduleEnabled: false,
  startsAt: "",
  endsAt: "",
};

export const PRESET_RIBBONS = [
  "NEW DROP Â· 1:1 BOOKINGS OPEN Â·",
  "LIMITED LAUNCH Â· 20% OFF THIS WEEK Â·",
  "COHORT APPLICATIONS NOW OPEN Â·",
  "LIVE WORKSHOP THIS FRIDAY AT 6 PM Â·",
];

export const STANDARD_STYLES: {
  id: AnnouncementStyle;
  label: string;
  desc: string;
}[] = [
  { id: "marquee", label: "Scrolling Ticker", desc: "Continuous motion strip" },
  { id: "banner", label: "Static Banner", desc: "Clean full-width bar" },
  { id: "pill", label: "Floating Pill", desc: "Compact rounded notice" },
  { id: "card", label: "Spotlight Card", desc: "Card with action button" },
];

export const PRO_STYLES: {
  id: AnnouncementStyle;
  label: string;
  desc: string;
}[] = [
  {
    id: "glass_ribbon",
    label: "Glass Ribbon",
    desc: "Frosted translucent bar",
  },
  { id: "pulse_live", label: "Pulse Live", desc: "Animated live dot alert" },
  { id: "gradient_glow", label: "Gradient Glow", desc: "Radiant ambient card" },
  { id: "countdown", label: "Drop Alert", desc: "Urgency tag + CTA" },
];

export const ANNOUNCEMENT_POSITIONS: {
  id: AnnouncementPosition;
  label: string;
  desc: string;
}[] = [
  { id: "top", label: "Top Bar", desc: "Above profile header" },
  { id: "below_header", label: "Below Header", desc: "Above your links" },
  { id: "bottom", label: "Bottom Bar", desc: "Above page footer" },
];

export const BADGE_OPTIONS: AnnouncementBadge[] = [
  "none",
  "NEW",
  "LIVE",
  "SALE",
  "LIMITED",
];

export const SOLID_COLOR_PRESETS: { name: string; bg: string; text: string }[] =
  [
    { name: "Obsidian", bg: "#18181B", text: "#FFFFFF" },
    { name: "Cranberry", bg: "#E23744", text: "#FFFFFF" },
    { name: "Wine", bg: "#5C0F1B", text: "#FDEBED" },
    { name: "Blush", bg: "#FDEBED", text: "#5C0F1B" },
    { name: "Porcelain", bg: "#FAF8F5", text: "#18181B" },
    { name: "Emerald", bg: "#065F46", text: "#ECFDF5" },
    { name: "Midnight", bg: "#0F172A", text: "#F8FAFC" },
    { name: "Amber", bg: "#B45309", text: "#FFFBEB" },
    { name: "Cobalt", bg: "#1D4ED8", text: "#EFF6FF" },
    { name: "Plum", bg: "#581C87", text: "#FAF5FF" },
  ];

export const GRADIENT_COLOR_PRESETS: {
  name: string;
  gradient: string;
  fallbackBg: string;
  text: string;
}[] = [
  {
    name: "Sunset",
    gradient: "linear-gradient(90deg, #FF512F 0%, #DD2476 100%)",
    fallbackBg: "#FF512F",
    text: "#FFFFFF",
  },
  {
    name: "Neon Dusk",
    gradient: "linear-gradient(90deg, #4F46E5 0%, #EC4899 52%, #F97316 100%)",
    fallbackBg: "#4F46E5",
    text: "#FFFFFF",
  },
  {
    name: "Ocean Pulse",
    gradient: "linear-gradient(90deg, #2563EB 0%, #06B6D4 55%, #10B981 100%)",
    fallbackBg: "#2563EB",
    text: "#FFFFFF",
  },
  {
    name: "Hyper Violet",
    gradient: "linear-gradient(90deg, #6D28D9 0%, #EC4899 100%)",
    fallbackBg: "#6D28D9",
    text: "#FFFFFF",
  },
  {
    name: "Crimson Gold",
    gradient: "linear-gradient(90deg, #991B1B 0%, #E23744 50%, #F59E0B 100%)",
    fallbackBg: "#991B1B",
    text: "#FFFFFF",
  },
  {
    name: "Aurora",
    gradient: "linear-gradient(90deg, #0EA5E9 0%, #34D399 100%)",
    fallbackBg: "#0EA5E9",
    text: "#0F172A",
  },
  {
    name: "Warm Peach",
    gradient: "linear-gradient(90deg, #FB7185 0%, #FBBF24 100%)",
    fallbackBg: "#FB7185",
    text: "#18181B",
  },
  {
    name: "Midnight Berry",
    gradient: "linear-gradient(90deg, #18181B 0%, #9F1239 55%, #FB7185 100%)",
    fallbackBg: "#18181B",
    text: "#FFFFFF",
  },
  {
    name: "Forest Moss",
    gradient: "linear-gradient(90deg, #14532D 0%, #15803D 100%)",
    fallbackBg: "#14532D",
    text: "#FFFFFF",
  },
  {
    name: "Midnight Ink",
    gradient: "linear-gradient(90deg, #18181B 0%, #3F3F46 100%)",
    fallbackBg: "#18181B",
    text: "#FAFAFA",
  },
];

export function isValidCtaUrl(raw: string): boolean {
  const candidate = ensureHttpUrl(raw);
  if (!candidate) return true;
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

export function isAnnouncementActiveNow(
  announcement: AnnouncementSettings,
  now: Date = new Date(),
): boolean {
  if (!announcement.enabled) return false;
  if (!announcement.scheduleEnabled) return true;

  if (announcement.startsAt) {
    const start = new Date(announcement.startsAt);
    if (!Number.isNaN(start.getTime()) && now < start) return false;
  }
  if (announcement.endsAt) {
    const end = new Date(announcement.endsAt);
    if (!Number.isNaN(end.getTime()) && now > end) return false;
  }
  return true;
}
