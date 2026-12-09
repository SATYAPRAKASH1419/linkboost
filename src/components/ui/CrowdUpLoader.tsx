import type { ImgHTMLAttributes, ReactNode } from "react";
import { ASSETS } from "@/lib/constants/assetConstants";

interface CrowdUpLoaderProps {
  /** Width and height in pixels (defaults to 48). */
  size?: number;
  /** Accessible label for screen readers. */
  label?: string;
  /** Optional visible caption rendered below the loader. */
  caption?: string;
  className?: string;
  imgProps?: Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    "src" | "alt" | "width" | "height"
  >;
}

/**
 * Animated CrowdUp pen-draw loader.
 */
export function CrowdUpLoader({
  size = 48,
  label = "Loading",
  caption,
  className = "",
  imgProps,
}: CrowdUpLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={caption ? undefined : label}
      className={`inline-flex flex-col items-center justify-center gap-3 ${className}`.trim()}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ASSETS.loader.crowdUpDraw}
        alt={caption ? "" : label}
        aria-hidden={caption ? true : undefined}
        width={size}
        height={size}
        loading="eager"
        decoding="sync"
        className="select-none pointer-events-none block scale-125"
        style={{ width: size, height: size }}
        {...imgProps}
      />
      {caption ? (
        <span className="text-sm text-text-muted font-medium">{caption}</span>
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </div>
  );
}

interface CrowdUpLoadingScreenProps {
  size?: number;
  label?: string;
  caption?: string;
  className?: string;
}

/**
 * Full-viewport centered loading screen featuring the CrowdUp pen-draw loader.
 */
export function CrowdUpLoadingScreen({
  size = 56,
  label = "Loading",
  caption,
  className = "min-h-screen w-full bg-surface-app",
}: CrowdUpLoadingScreenProps) {
  return (
    <div className={`flex items-center justify-center ${className}`.trim()}>
      <CrowdUpLoader size={size} label={label} caption={caption} />
    </div>
  );
}

interface CrowdUpSkeletonOverlayProps {
  children: ReactNode;
  size?: number;
  label?: string;
  caption?: string;
  className?: string;
}

/**
 * Renders a skeleton in the background with a subtle blur and centers the
 * CrowdUp pen-draw loader on top.
 */
export function CrowdUpSkeletonOverlay({
  children,
  size = 48,
  label = "Loading",
  caption,
  className = "",
}: CrowdUpSkeletonOverlayProps) {
  return (
    <div className={`relative ${className}`.trim()}>
      <div aria-hidden="true" className="select-none pointer-events-none">
        {children}
      </div>
      <div className="absolute inset-0 z-10 flex items-center justify-center bg-surface-app/25 backdrop-blur-[2.5px]">
        <div className="translate-y-6">
          <CrowdUpLoader size={size} label={label} caption={caption} />
        </div>
      </div>
    </div>
  );
}
