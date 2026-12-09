"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { THEME_STORAGE_KEY } from "@/lib/theme/themeStore";

const LIGHT_ONLY_PATHS = new Set([
  "/",
  "/about",
  "/contact",
  "/login",
  "/signup",
]);

export function isLightOnlyPath(pathname: string): boolean {
  return LIGHT_ONLY_PATHS.has(pathname);
}

export function RouteThemeSync() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (isLightOnlyPath(pathname)) {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
      return;
    }

    let isDark = false;
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      isDark = saved
        ? saved === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      isDark = false;
    }

    if (isDark) {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
  }, [pathname]);

  return null;
}
