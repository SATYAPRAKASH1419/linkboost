"use client";

import type { CSSProperties } from "react";
import type {
  WallpaperStyle,
  WallpaperTransform,
} from "@/features/editor/types";

interface WallpaperMediaLayerProps {
  wallpaperStyle: WallpaperStyle;
  wallpaperImageUrl: string | null;
  wallpaperVideoUrl: string | null;
  wallpaperTransform: WallpaperTransform;
  headerBannerColor: string;
  bgTop: string;
  fixed?: boolean;
}

export function WallpaperMediaLayer({
  wallpaperStyle,
  wallpaperImageUrl,
  wallpaperVideoUrl,
  wallpaperTransform,
  headerBannerColor,
  bgTop,
  fixed = false,
}: WallpaperMediaLayerProps) {
  if (wallpaperStyle !== "image" && wallpaperStyle !== "video") {
    return null;
  }

  const clampPos = (v: number) => Math.max(0, Math.min(100, 50 + v));
  const mediaStyle: CSSProperties = {
    objectPosition: `${clampPos(wallpaperTransform.offsetX)}% ${clampPos(wallpaperTransform.offsetY)}%`,
    transform: `scale(${wallpaperTransform.zoom})`,
    transformOrigin: `${clampPos(wallpaperTransform.offsetX)}% ${clampPos(wallpaperTransform.offsetY)}%`,
  };
  const scrimStyle: CSSProperties = {
    backgroundColor: `rgba(0, 0, 0, ${wallpaperTransform.overlayOpacity / 100})`,
  };
  const posClass = fixed ? "fixed" : "absolute";
  const orbSizeClass = fixed
    ? "h-96 w-96 -top-24 -left-24"
    : "h-64 w-64 -top-16 -left-16";
  const orbSizeBottomClass = fixed
    ? "h-96 w-96 -bottom-24 -right-24"
    : "h-64 w-64 -bottom-16 -right-16";

  if (wallpaperStyle === "image") {
    return (
      <div
        className={`pointer-events-none ${posClass} inset-0 z-0 overflow-hidden`}
        aria-hidden="true"
      >
        {wallpaperImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={wallpaperImageUrl}
            alt=""
            className="h-full w-full object-cover"
            style={mediaStyle}
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: `radial-gradient(circle at 20% 20%, ${headerBannerColor || "#5C0F1B"}88 0%, transparent 55%), radial-gradient(circle at 80% 80%, #E2374466 0%, transparent 55%), linear-gradient(160deg, ${bgTop}, #18181B)`,
            }}
          />
        )}
        <div className="absolute inset-0" style={scrimStyle} />
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none ${posClass} inset-0 z-0 overflow-hidden bg-[#121216]`}
      aria-hidden="true"
    >
      {wallpaperVideoUrl ? (
        <video
          src={wallpaperVideoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          style={mediaStyle}
        />
      ) : (
        <>
          <div
            className={`absolute ${orbSizeClass} rounded-full blur-3xl opacity-60 animate-pulse`}
            style={{ backgroundColor: headerBannerColor || "#5C0F1B" }}
          />
          <div
            className={`absolute ${orbSizeBottomClass} rounded-full blur-3xl opacity-50 animate-pulse`}
            style={{ backgroundColor: "#E23744", animationDelay: "700ms" }}
          />
        </>
      )}
      <div className="absolute inset-0" style={scrimStyle} />
    </div>
  );
}
