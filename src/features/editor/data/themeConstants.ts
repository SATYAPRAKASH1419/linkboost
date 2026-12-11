import type {
  PageThemeId,
  WallpaperCustomOptions,
  WallpaperTransform,
} from "@/features/editor/types";

export const DEFAULT_WALLPAPER_OPTIONS: WallpaperCustomOptions = {
  gradientEndColor: "#FDEBED",
  gradientAngle: 145,
  ambientColor1: "#E23744",
  ambientColor2: "#F59E0B",
  patternType: "dots",
  patternColor: "#18181B",
  patternOpacity: 16,
  patternSize: 18,
};

export const DEFAULT_WALLPAPER_TRANSFORM: WallpaperTransform = {
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
  aspectRatio: "9:16",
  overlayOpacity: 25,
};

export const THEME_CURATED: {
  id: PageThemeId;
  name: string;
  bg: string;
  btn: string;
  btnText: string;
  text: string;
}[] = [
  {
    id: "porcelain",
    name: "Porcelain",
    bg: "#FAF8F5",
    btn: "#FFFFFF",
    btnText: "#18181B",
    text: "#18181B",
  },
  {
    id: "wine",
    name: "Wine",
    bg: "#5C0F1B",
    btn: "#FDEBED",
    btnText: "#2A0A10",
    text: "#FDEBED",
  },
  {
    id: "blush",
    name: "Blush",
    bg: "#FDEBED",
    btn: "#FFFFFF",
    btnText: "#5C0F1B",
    text: "#5C0F1B",
  },
  {
    id: "ink",
    name: "Obsidian",
    bg: "#18181B",
    btn: "#2B2B30",
    btnText: "#F4F4F5",
    text: "#F4F4F5",
  },
  {
    id: "cranberry",
    name: "Cranberry",
    bg: "#E23744",
    btn: "#FFFFFF",
    btnText: "#5C0F1B",
    text: "#FFFFFF",
  },
];

export const PAGE_FONTS = [
  "Plus Jakarta Sans",
  "Inter",
  "DM Sans",
  "Outfit",
  "Playfair Display",
  "Lora",
  "JetBrains Mono",
  "Space Mono",
  "Raleway",
  "Nunito",
];
