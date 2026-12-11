import type { PageThemeId } from "@/features/editor/components/EditorPhonePreview";
import { DEFAULT_WALLPAPER_OPTIONS } from "@/features/editor/data/themeConstants";
import type { WallpaperCustomOptions } from "@/features/editor/types";

export interface ThemePalette {
  bgTop: string;
  bgBottom: string;
  text: string;
  avatarBg: string;
  avatarText: string;
  btnBg: string;
  btnText: string;
  heroBg: string;
  heroText: string;
  isLight: boolean;
}

export const THEME_PALETTES: Record<PageThemeId, ThemePalette> = {
  porcelain: {
    bgTop: "#FAF8F5",
    bgBottom: "#F2ECE6",
    text: "#18181B",
    avatarBg: "#18181B",
    avatarText: "#FAF8F5",
    btnBg: "#FFFFFF",
    btnText: "#18181B",
    heroBg: "#E23744",
    heroText: "#FFFFFF",
    isLight: true,
  },
  wine: {
    bgTop: "#5C0F1B",
    bgBottom: "#6D1423",
    text: "#FDEBED",
    avatarBg: "#FDEBED",
    avatarText: "#5C0F1B",
    btnBg: "#FDEBED",
    btnText: "#2A0A10",
    heroBg: "#E23744",
    heroText: "#FFFFFF",
    isLight: false,
  },
  blush: {
    bgTop: "#FDEBED",
    bgBottom: "#FBDDE0",
    text: "#5C0F1B",
    avatarBg: "#5C0F1B",
    avatarText: "#FDEBED",
    btnBg: "#FFFFFF",
    btnText: "#5C0F1B",
    heroBg: "#E23744",
    heroText: "#FFFFFF",
    isLight: true,
  },
  ink: {
    bgTop: "#18181B",
    bgBottom: "#222226",
    text: "#F4F4F5",
    avatarBg: "#FFFFFF",
    avatarText: "#18181B",
    btnBg: "#2B2B30",
    btnText: "#F4F4F5",
    heroBg: "#E23744",
    heroText: "#FFFFFF",
    isLight: false,
  },
  cranberry: {
    bgTop: "#E23744",
    bgBottom: "#C92C39",
    text: "#FFFFFF",
    avatarBg: "#FDEBED",
    avatarText: "#5C0F1B",
    btnBg: "#FFFFFF",
    btnText: "#5C0F1B",
    heroBg: "#18181B",
    heroText: "#FFFFFF",
    isLight: false,
  },
};

export function sanitizeExternalUrl(raw?: string): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  const candidate = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function isLightColor(hexInput: string, fallback: boolean): boolean {
  const hex = hexInput.replace("#", "");
  if (hex.length !== 6) return fallback;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return r * 0.299 + g * 0.587 + b * 0.114 > 128;
}

function hexWithAlpha(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return `rgba(0, 0, 0, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return `rgba(0, 0, 0, ${alpha})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function buildWallpaperBackground(
  wallpaperStyle: "fill" | "gradient" | "blur" | "pattern" | "image" | "video",
  bgTop: string,
  bgBottom: string,
  accentHex: string,
  options?: Partial<WallpaperCustomOptions>,
): React.CSSProperties {
  const opts = { ...DEFAULT_WALLPAPER_OPTIONS, ...(options ?? {}) };

  if (wallpaperStyle === "gradient") {
    return {
      background: `linear-gradient(${opts.gradientAngle}deg, ${bgTop} 0%, ${opts.gradientEndColor} 100%)`,
    };
  }
  if (wallpaperStyle === "blur") {
    const c1 = hexWithAlpha(opts.ambientColor1, 0.58);
    const c2 = hexWithAlpha(opts.ambientColor2, 0.5);
    return {
      backgroundColor: bgTop,
      backgroundImage: `radial-gradient(circle at 16% 16%, ${c1} 0%, transparent 54%), radial-gradient(circle at 84% 82%, ${c2} 0%, transparent 54%)`,
    };
  }
  if (wallpaperStyle === "pattern") {
    const pColor = hexWithAlpha(
      opts.patternColor,
      Math.max(0.04, Math.min(0.8, opts.patternOpacity / 100)),
    );
    const size = Math.max(10, Math.min(48, opts.patternSize));

    switch (opts.patternType) {
      case "grid":
        return {
          backgroundColor: bgTop,
          backgroundImage: `linear-gradient(to right, ${pColor} 1px, transparent 1px), linear-gradient(to bottom, ${pColor} 1px, transparent 1px)`,
          backgroundSize: `${size}px ${size}px`,
        };
      case "diagonal": {
        const stripeGap = Math.max(8, Math.round(size * 0.65));
        return {
          backgroundColor: bgTop,
          backgroundImage: `repeating-linear-gradient(135deg, ${pColor} 0px, ${pColor} 1.5px, transparent 1.5px, transparent ${stripeGap}px)`,
        };
      }
      case "checker":
        return {
          backgroundColor: bgTop,
          backgroundImage: `conic-gradient(${pColor} 90deg, transparent 90deg 180deg, ${pColor} 180deg 270deg, transparent 270deg)`,
          backgroundSize: `${size}px ${size}px`,
        };
      case "cross": {
        const crossGap = Math.max(10, Math.round(size * 0.8));
        return {
          backgroundColor: bgTop,
          backgroundImage: `repeating-linear-gradient(45deg, ${pColor} 0px, ${pColor} 1px, transparent 1px, transparent ${crossGap}px), repeating-linear-gradient(-45deg, ${pColor} 0px, ${pColor} 1px, transparent 1px, transparent ${crossGap}px)`,
        };
      }
      case "rings": {
        const ringSize = Math.round(size * 1.45);
        return {
          backgroundColor: bgTop,
          backgroundImage: `radial-gradient(circle, transparent 42%, ${pColor} 44%, ${pColor} 49%, transparent 51%)`,
          backgroundSize: `${ringSize}px ${ringSize}px`,
        };
      }
      case "dots":
      default:
        return {
          backgroundColor: bgTop,
          backgroundImage: `radial-gradient(${pColor} 1.5px, transparent 1.5px)`,
          backgroundSize: `${size}px ${size}px`,
        };
    }
  }
  if (wallpaperStyle === "image") {
    return {
      backgroundColor: bgTop,
      backgroundImage: `linear-gradient(145deg, ${bgTop} 0%, ${accentHex}44 48%, #18181B33 100%)`,
    };
  }
  if (wallpaperStyle === "video") {
    return {
      backgroundColor: "#121216",
      backgroundImage: `radial-gradient(circle at 25% 25%, ${accentHex}55 0%, transparent 55%), radial-gradient(circle at 78% 72%, #E2374444 0%, transparent 55%)`,
    };
  }
  return {
    background: `linear-gradient(180deg, ${bgTop} 0px, ${bgTop} 160px, ${bgBottom} 100%)`,
  };
}

export function getButtonShadowCss(
  shadow: "none" | "soft" | "strong" | "hard",
  shadowColor: string,
): string | undefined {
  switch (shadow) {
    case "soft":
      return `0 4px 14px -2px ${hexWithAlpha(shadowColor, 0.22)}`;
    case "strong":
      return `0 10px 26px -4px ${hexWithAlpha(shadowColor, 0.38)}`;
    case "hard":
      return `3px 3px 0px ${shadowColor}`;
    default:
      return undefined;
  }
}
