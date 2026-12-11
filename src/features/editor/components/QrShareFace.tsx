"use client";

import { useState, useSyncExternalStore } from "react";
import { ASSETS } from "@/constants/assets";
import type { ButtonStyle } from "@/features/editor/components/EditorPhonePreview";
import type { QrCodeSettings, ShadowStyle } from "@/features/editor/types";
import { QrCodeSvg } from "@/features/editor/components/QrCodeSvg";
import { buildQrSvgString } from "@/features/editor/data/qrUtils";
import {
  getButtonShadowCss,
  isLightColor,
} from "@/features/editor/data/previewPalettes";

interface QrShareFaceProps {
  username: string;
  displayName: string;
  qrSettings: QrCodeSettings;
  bgStyle: React.CSSProperties;
  textColor: string;
  btnBg: string;
  btnText: string;
  buttonStyle?: ButtonStyle;
  cornerRadiusPx?: string;
  radiusClass?: string;
  btnShadow?: ShadowStyle;
  btnShadowColor?: string;
  isLightBg?: boolean;
  fontFamily: string;
  compact?: boolean;
  onClose: () => void;
}

export function QrShareFace({
  username,
  displayName,
  qrSettings,
  bgStyle,
  textColor,
  btnBg,
  btnText,
  buttonStyle = "filled",
  cornerRadiusPx,
  radiusClass = "rounded-full",
  btnShadow = "none",
  btnShadowColor,
  isLightBg = true,
  fontFamily,
  compact = true,
  onClose,
}: QrShareFaceProps) {
  const [copied, setCopied] = useState(false);

  const cleanHandle = username.trim() || "username";
  const shortUrl = `crowdup.bio/${cleanHandle}`;
  const origin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => process.env.NEXT_PUBLIC_SITE_URL || "https://crowdup.bio",
  );
  const fullUrl = username.trim()
    ? `${origin}/${cleanHandle}`
    : process.env.NEXT_PUBLIC_SITE_URL || "https://crowdup.bio";

  const initialChar =
    (displayName.trim() || cleanHandle || "L").replace(/^@/, "")[0] || "L";
  const cardTextColor = isLightColor(qrSettings.bgColor, true)
    ? "#111111"
    : "#FFFFFF";

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  function handleWhatsApp() {
    const shareText = `Check out ${displayName.trim() || `@${cleanHandle}`} on CrowdUp: ${fullUrl}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareText)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  async function handleMore() {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({
          title: displayName.trim() || `@${cleanHandle}`,
          text: `Visit ${shortUrl}`,
          url: fullUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to copy
      }
    }
    await handleCopy();
  }

  function handleDownloadQr() {
    const size = 900;
    const svg = buildQrSvgString(qrSettings, fullUrl, initialChar, {
      width: size,
    });
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, size, size);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const objectUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = objectUrl;
        a.download = `${cleanHandle}-qr.png`;
        a.click();
        URL.revokeObjectURL(objectUrl);
      }, "image/png");
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  const showDownloadQr = qrSettings.showDownloadQr ?? true;
  const showShareActions = qrSettings.showShareActions ?? true;

  const shadowCss = getButtonShadowCss(btnShadow, btnShadowColor || textColor);
  const themedBtnStyle: React.CSSProperties =
    buttonStyle === "outline"
      ? {
          backgroundColor: "transparent",
          color: textColor,
          borderColor: textColor,
          borderWidth: "1.5px",
          borderStyle: "solid",
          ...(cornerRadiusPx ? { borderRadius: cornerRadiusPx } : {}),
          ...(shadowCss ? { boxShadow: shadowCss } : {}),
        }
      : buttonStyle === "soft"
        ? {
            backgroundColor: isLightBg
              ? "rgba(24, 24, 27, 0.08)"
              : "rgba(255, 255, 255, 0.14)",
            color: textColor,
            borderColor: "transparent",
            ...(cornerRadiusPx ? { borderRadius: cornerRadiusPx } : {}),
            ...(shadowCss ? { boxShadow: shadowCss } : {}),
          }
        : {
            backgroundColor: btnBg,
            color: btnText,
            borderColor: "transparent",
            ...(cornerRadiusPx ? { borderRadius: cornerRadiusPx } : {}),
            ...(shadowCss ? { boxShadow: shadowCss } : {}),
          };

  const frostedPillClass = `z-20 grid h-9 w-9 place-items-center rounded-full backdrop-blur-md border transition-transform ${
    isLightBg
      ? "bg-black/5 border-black/10 text-[#111111]"
      : "bg-black/30 border-white/15 text-white"
  }`;

  return (
    <div
      className={`relative z-10 flex h-full w-full flex-col items-center overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-center ${
        compact ? "px-5 pt-14 pb-6" : "px-6 pt-16 pb-10 justify-center"
      }`}
      style={{
        ...bgStyle,
        color: textColor,
        fontFamily,
      }}
    >
      <span
        aria-hidden="true"
        className={`absolute top-3.5 left-3.5 ${frostedPillClass}`}
      >
        <img
          src={
            isLightBg ? ASSETS.brand.symbolCranberry : ASSETS.brand.symbolWhite
          }
          alt=""
          className="h-3.5 w-auto"
        />
      </span>

      <button
        type="button"
        onClick={onClose}
        aria-label="Back to page"
        className={`absolute top-3.5 right-3.5 ${frostedPillClass} hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2`}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <h2
        className={`font-semibold tracking-tight ${
          compact
            ? "text-[22px] leading-tight mb-3.5"
            : "text-[28px] leading-tight mb-5"
        }`}
      >
        Share my page
      </h2>

      <div
        className={`w-full ${compact ? "max-w-[200px]" : "max-w-[280px]"} rounded-[24px] p-3.5 shadow-[0_24px_48px_-22px_rgba(0,0,0,0.55)]`}
        style={{
          backgroundColor: qrSettings.bgColor,
          color: cardTextColor,
        }}
      >
        <div className="overflow-hidden rounded-[14px]">
          <QrCodeSvg
            settings={qrSettings}
            url={fullUrl}
            initialChar={initialChar}
            ariaLabel={`QR code for ${shortUrl}`}
          />
        </div>
        {qrSettings.caption.trim() && (
          <p className="mt-2.5 text-[12px] font-bold tracking-[-0.01em] leading-snug break-words whitespace-normal">
            {qrSettings.caption}
          </p>
        )}
      </div>

      <p className="mt-3.5 mb-3 text-[11.5px] font-semibold opacity-75 truncate max-w-full">
        {shortUrl}
      </p>

      {showShareActions && (
        <div
          className={`flex w-full gap-1.5 ${compact ? "max-w-[224px]" : "max-w-[300px]"}`}
        >
          <button
            type="button"
            onClick={handleCopy}
            className={`flex-1 whitespace-nowrap py-2 px-2 ${
              compact ? "text-[10.5px]" : "text-[12px]"
            } font-bold shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] ${
              cornerRadiusPx ? "" : radiusClass
            }`}
            style={themedBtnStyle}
          >
            {copied ? "Copied!" : "Copy link"}
          </button>
          <button
            type="button"
            onClick={handleWhatsApp}
            className={`flex-1 whitespace-nowrap py-2 px-2 ${
              compact ? "text-[10.5px]" : "text-[12px]"
            } font-bold shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] ${
              cornerRadiusPx ? "" : radiusClass
            }`}
            style={themedBtnStyle}
          >
            WhatsApp
          </button>
          <button
            type="button"
            onClick={handleMore}
            className={`flex-1 whitespace-nowrap py-2 px-2 ${
              compact ? "text-[10.5px]" : "text-[12px]"
            } font-bold shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] ${
              cornerRadiusPx ? "" : radiusClass
            }`}
            style={themedBtnStyle}
          >
            More
          </button>
        </div>
      )}

      {showDownloadQr && (
        <button
          type="button"
          onClick={handleDownloadQr}
          className={`mt-2 inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap py-2 px-3 ${
            compact ? "max-w-[224px] text-[11px]" : "max-w-[300px] text-[12px]"
          } font-bold shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] ${
            cornerRadiusPx ? "" : radiusClass
          }`}
          style={themedBtnStyle}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v12m0 0-4-4m4 4 4-4" />
            <path d="M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" />
          </svg>
          <span>Download QR</span>
        </button>
      )}
    </div>
  );
}
