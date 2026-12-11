"use client";

import { useMemo, useState } from "react";
import type { SavedPageConfig } from "@/lib/publicPageConfig";
import { useHistoryLocalStorage } from "@/features/editor/hooks/useEditorPersistence";
import {
  DEFAULT_WALLPAPER_OPTIONS,
  DEFAULT_WALLPAPER_TRANSFORM,
} from "@/features/editor/data/themeConstants";
import type {
  ButtonStyle,
  CornerIdx,
  DesignPanel,
  DesignSetters,
  DesignState,
  HeaderBioSettings,
  PageThemeId,
  ShadowStyle,
  WallpaperCustomOptions,
  WallpaperStyle,
  WallpaperTransform,
} from "@/features/editor/types";

export interface ThemeSettings {
  selectedTheme: PageThemeId;
  wallpaperStyle: WallpaperStyle;
  wallpaperImageUrl: string | null;
  wallpaperVideoUrl: string | null;
  wallpaperTransform: WallpaperTransform;
  wallpaperOptions: WallpaperCustomOptions;
  bgColor: string;
  buttonStyle: ButtonStyle;
  cornerIdx: CornerIdx;
  btnShadow: ShadowStyle;
  btnShadowColor: string;
  btnColor: string;
  btnTextColor: string;
  pageFont: string;
  pageTextColor: string;
}

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  selectedTheme: "porcelain",
  wallpaperStyle: "fill",
  wallpaperImageUrl: null,
  wallpaperVideoUrl: null,
  wallpaperTransform: DEFAULT_WALLPAPER_TRANSFORM,
  wallpaperOptions: DEFAULT_WALLPAPER_OPTIONS,
  bgColor: "#FAF8F5",
  buttonStyle: "filled",
  cornerIdx: 2,
  btnShadow: "none",
  btnShadowColor: "#18181B",
  btnColor: "#FFFFFF",
  btnTextColor: "#18181B",
  pageFont: "Inter",
  pageTextColor: "#18181B",
};

export function useEditorTheme(
  username: string,
  initialPageConfig: Partial<SavedPageConfig> | null | undefined,
  headerBio: HeaderBioSettings,
  updateHeaderBio: (fn: (prev: HeaderBioSettings) => HeaderBioSettings) => void,
) {
  const initialThemeSettings: ThemeSettings = useMemo(
    () => ({
      selectedTheme:
        initialPageConfig?.selectedTheme ??
        DEFAULT_THEME_SETTINGS.selectedTheme,
      wallpaperStyle:
        initialPageConfig?.wallpaperStyle ??
        DEFAULT_THEME_SETTINGS.wallpaperStyle,
      wallpaperImageUrl: initialPageConfig?.wallpaperImageUrl ?? null,
      wallpaperVideoUrl: initialPageConfig?.wallpaperVideoUrl ?? null,
      wallpaperTransform: {
        ...DEFAULT_WALLPAPER_TRANSFORM,
        ...(initialPageConfig?.wallpaperTransform ?? {}),
      },
      wallpaperOptions: {
        ...DEFAULT_WALLPAPER_OPTIONS,
        ...(initialPageConfig?.wallpaperOptions ?? {}),
      },
      bgColor: initialPageConfig?.bgColor ?? DEFAULT_THEME_SETTINGS.bgColor,
      buttonStyle:
        initialPageConfig?.buttonStyle ?? DEFAULT_THEME_SETTINGS.buttonStyle,
      cornerIdx:
        initialPageConfig?.cornerIdx ?? DEFAULT_THEME_SETTINGS.cornerIdx,
      btnShadow:
        initialPageConfig?.btnShadow ?? DEFAULT_THEME_SETTINGS.btnShadow,
      btnShadowColor:
        initialPageConfig?.btnShadowColor ??
        DEFAULT_THEME_SETTINGS.btnShadowColor,
      btnColor: initialPageConfig?.btnColor ?? DEFAULT_THEME_SETTINGS.btnColor,
      btnTextColor:
        initialPageConfig?.btnTextColor ?? DEFAULT_THEME_SETTINGS.btnTextColor,
      pageFont: initialPageConfig?.pageFont ?? DEFAULT_THEME_SETTINGS.pageFont,
      pageTextColor:
        initialPageConfig?.pageTextColor ??
        DEFAULT_THEME_SETTINGS.pageTextColor,
    }),
    [initialPageConfig],
  );

  const [designPanel, setDesignPanel] = useState<DesignPanel>("theme");
  const themeState = useHistoryLocalStorage<ThemeSettings>(
    `crowdup:theme:${username || "default"}`,
    initialThemeSettings,
    undefined,
    Boolean(initialPageConfig?.selectedTheme),
  );

  const v = themeState.value;

  const designState: DesignState = {
    ...v,
    altTitleFont: headerBio.altTitleFont,
    titleColor: headerBio.titleColor,
  };

  const designSetters: DesignSetters = {
    setDesignPanel,
    setSelectedTheme: (val) =>
      themeState.update((p) => ({ ...p, selectedTheme: val })),
    setWallpaperStyle: (val) =>
      themeState.update((p) => ({ ...p, wallpaperStyle: val })),
    setWallpaperImageUrl: (val) =>
      themeState.update((p) => ({ ...p, wallpaperImageUrl: val })),
    setWallpaperVideoUrl: (val) =>
      themeState.update((p) => ({ ...p, wallpaperVideoUrl: val })),
    setWallpaperTransform: (val) =>
      themeState.update((p) => ({ ...p, wallpaperTransform: val })),
    setWallpaperOptions: (patch) =>
      themeState.update((p) => ({
        ...p,
        wallpaperOptions: { ...p.wallpaperOptions, ...patch },
      })),
    setBgColor: (val) => themeState.update((p) => ({ ...p, bgColor: val })),
    setButtonStyle: (val) =>
      themeState.update((p) => ({ ...p, buttonStyle: val })),
    setCornerIdx: (val) => themeState.update((p) => ({ ...p, cornerIdx: val })),
    setBtnShadow: (val) => themeState.update((p) => ({ ...p, btnShadow: val })),
    setBtnShadowColor: (val) =>
      themeState.update((p) => ({ ...p, btnShadowColor: val })),
    setBtnColor: (val) => themeState.update((p) => ({ ...p, btnColor: val })),
    setBtnTextColor: (val) =>
      themeState.update((p) => ({ ...p, btnTextColor: val })),
    setPageFont: (val) => themeState.update((p) => ({ ...p, pageFont: val })),
    setPageTextColor: (val) =>
      themeState.update((p) => ({ ...p, pageTextColor: val })),
    setAltTitleFont: (val) =>
      updateHeaderBio((p) => ({ ...p, altTitleFont: val })),
    setTitleColor: (c) => updateHeaderBio((p) => ({ ...p, titleColor: c })),
  };

  function handleResetTheme() {
    themeState.update(() => DEFAULT_THEME_SETTINGS);
    updateHeaderBio((p) => ({
      ...p,
      altTitleFont: false,
      titleColor: DEFAULT_THEME_SETTINGS.pageTextColor,
    }));
  }

  return {
    designPanel,
    themeState,
    designState,
    designSetters,
    handleResetTheme,
  };
}
