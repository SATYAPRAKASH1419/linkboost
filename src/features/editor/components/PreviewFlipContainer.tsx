"use client";

import type { CSSProperties, ReactNode } from "react";
import type { QrCodeSettings, ShadowStyle } from "@/features/editor/types";
import type { ButtonStyle } from "@/features/editor/components/EditorPhonePreview";
import { QrShareFace } from "@/features/editor/components/QrShareFace";

interface PreviewFlipContainerProps {
  flipped: boolean;
  onCloseShare: () => void;
  faceClassName: string;
  outerClassName: string;
  useGridLayout?: boolean;
  wallpaperMediaLayer?: ReactNode;
  shareTriggerButton: ReactNode;
  screenContent: ReactNode;
  qrFaceProps: {
    username: string;
    displayName: string;
    qrSettings: QrCodeSettings;
    bgStyle: CSSProperties;
    textColor: string;
    btnBg: string;
    btnText: string;
    buttonStyle: ButtonStyle;
    cornerRadiusPx?: string;
    radiusClass: string;
    btnShadow: ShadowStyle;
    btnShadowColor?: string;
    isLightBg: boolean;
    fontFamily: string;
    compact: boolean;
  };
}

const FLIP_STYLE_BASE: CSSProperties = {
  transformStyle: "preserve-3d",
  transition: "transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
};

export function PreviewFlipContainer({
  flipped,
  onCloseShare,
  faceClassName,
  outerClassName,
  useGridLayout = false,
  wallpaperMediaLayer,
  shareTriggerButton,
  screenContent,
  qrFaceProps,
}: PreviewFlipContainerProps) {
  const flipStyle: CSSProperties = {
    ...FLIP_STYLE_BASE,
    transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
  };

  const frontPosClass = useGridLayout
    ? "col-start-1 row-start-1 flex flex-col items-center relative"
    : `absolute inset-0 overflow-hidden ${faceClassName}`;

  const backPosClass = useGridLayout
    ? `col-start-1 row-start-1 flex flex-col overflow-hidden ${faceClassName}`
    : `absolute inset-0 overflow-hidden ${faceClassName}`;

  return (
    <div className={outerClassName} style={{ perspective: "1300px" }}>
      <div
        className={
          useGridLayout
            ? "relative w-full flex-1 grid"
            : "relative h-full w-full"
        }
        style={flipStyle}
      >
        <div
          className={frontPosClass}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          inert={flipped ? true : undefined}
        >
          {wallpaperMediaLayer}
          {shareTriggerButton}
          {screenContent}
        </div>
        <div
          className={backPosClass}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          inert={!flipped ? true : undefined}
        >
          {wallpaperMediaLayer}
          <QrShareFace {...qrFaceProps} onClose={onCloseShare} />
        </div>
      </div>
    </div>
  );
}
