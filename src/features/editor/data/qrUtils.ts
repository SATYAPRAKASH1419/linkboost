import qrcode from "qrcode-generator";
import jsQR from "jsqr";
import type { QrCodeSettings } from "@/features/editor/types";

export const CROWDUP_SYMBOL_PATH =
  "M792,68c2.23,0,4.46,0,6.75,.01C866.8,68.1,932.41,78.59,986,124c2.17,1.79,4.33,3.59,6.56,5.44c11.55,10.18,22.31,20.98,32.44,32.56c1.73,1.96,3.47,3.92,5.25,5.94c51.54,63.3,70.64,152.02,52.75,231.06c-.44,1.98-.89,3.96-1.34,6c-9.35,39.5-26.05,79.81-52.66,111c-1.86,2.21-3.71,4.41-5.62,6.69c-34.66,39.75-82.86,77.49-137.39,77.44c-2.51,0-5.03,0-7.62,0c-8.36,.01-16.71,.01-25.07,0c-5.77,0-11.55,0-17.33,.01c-12.12,0-24.25,0-36.37-.01c-15.59-.01-31.17,0-46.76,0c-11.93,.01-23.86,.01-35.8,0c-5.75,0-11.5,0-17.25,.01c-8.01,0-16.03-.01-24.04-.01c-2.4,0-4.81,0-7.29,.01c-16.35-.03-16.35-.03-17.46-1.14c-.11-7.52-.15-15.03-.15-22.55c0-1.2,0-1.2-.01-7.23c0-7.94-.01-15.88-.01-23.81c0-5.5,0-10.99-.01-16.48c0-11.54-.01-23.08-.01-34.61c0-14.81-.01-29.61-.03-44.41c-.01-11.35-.01-22.71-.01-34.06c0-5.46,0-10.91-.01-16.37c-.01-7.63-.01-15.26,0-22.89c-.01-2.27-.01-4.53-.02-6.87c.03-16.7,.68-28.08,14.26-39.72c10.82-4.06,19.79-4.22,31.31-4.31c3.09-.04,6.18-.08,9.37-.12c24.01,1.1,43.26,9.1,55.32,30.43c6.95,14.38,8.37,28.85,8.44,44.67c.01,1.55,.01,1.55,.08,9.39c.01,1.6,.01,1.6,.04,9.69c.04,6.37,.08,12.74,.13,19.11c.01,1.4,.01,1.4,.04,8.51c.62,17.57,.62,17.57,6.27,24.63c12.02,6.01,30.26,3.18,43.56,3.19c2.15,.01,4.31,.02,6.52,.03C871.58,475.27,908.5,456.3,935,419c25.82-45.56,27.57-97.51,3.13-144.44C931.61,264.2,924.35,254.93,916,246c-1.38-1.48-2.76-2.97-4.19-4.5c-29.5-27.58-64.83-31.65-103.35-31.67c-2.15,0-4.3,0-6.52-.01c-4.54,0-9.08-.01-13.62-.01c-6.9,0-13.8-.02-20.7-.03c-4.43-.01-8.86-.01-13.28-.01c-2.04-.01-4.08-.01-6.19-.02C697.33,209.83,653.41,224.49,622,266c-5.66,7.25-11.37,14.46-17.12,21.63c-3.5,4.39-6.96,8.81-10.32,13.31c-7.1,9.43-14.64,18.5-22.12,27.62c-14.54,17.81-14.54,17.81-20.38,25.88C546.65,361.85,540.8,368.89,535,376c-1.73,2.27-3.46,4.54-5.25,6.88c-15.98,20.6-28.44,24.28-54.37,24.75c-2.09,.03-4.18,.07-6.33,.11c-88.02,1.45-88.02,1.45-99.05-7.74c-3.74-7.48,.76-13.52,4-20c3.6-4.72,7.27-9.38,11-14c2.17-2.83,4.33-5.67,6.5-8.5c7.41-9.69,14.81-19.36,22.75-28.62c7.28-8.71,14-17.77,20.75-26.88c6.68-8.93,13.4-17.83,20.19-26.69c4.23-5.54,8.34-11.08,12.31-16.81c3.98-5.75,8.12-11.27,12.38-16.81c6.68-8.71,12.93-17.63,19.12-26.69c3.31-4.35,6.65-8.68,10-13c4.67-6.33,9.34-12.66,14-19C593.92,87.81,677.65,67.25,792,68Z M477,118c3.75,7.49-.09,11.74-4,18c-3.97,5.03-7.97,10.02-12,15c-1.81,2.31-3.63,4.62-5.5,7c-3.79,4.83-7.63,9.61-11.5,14.38c-6.03,7.66-11.49,15.58-17,23.62c-11.15,14.79-18.66,23.76-38,22c-1.31-.32-1.31-.32-7.94-1.94C328.02,205.19,277.85,216.15,239,255c-30.76,40.91-40.49,88.1-23.19,136.94c20.76,46,60.34,73.08,110.19,78.06c6.88,.11,13.76,.16,20.64,.17c1.03,.01,1.03,.01,6.28,.02c4.5,.02,9,.03,13.49,.04c7.12,.02,14.23,.04,21.35,.06c20.23,.08,40.45,.14,60.68,.19c12.38,.03,24.75,.07,37.13,.12c4.72,.01,9.43,.03,14.15,.03c6.59,.02,13.18,.04,19.77,.07c1.9,0,1.9,0,11.37,.03c9.7,.29,16.01,.85,24.14,6.27c6.7,16.75-7.87,34.73-17.37,47.69c-38.92,48.82-86.32,76.09-149.18,76.08c-1.73,.01-1.73,.01-10.39,.04c-7.24,.01-14.48,.02-21.71,.01c-11.05-.01-22.09,.06-33.13,.13c-7.05,0-14.09,.01-21.14,.01c-3.29,.02-6.57,.05-9.96,.07c-17.86-.08-31.85-1.73-48.12-9.03c-2.26-.91-4.52-1.83-6.84-2.77C206.15,575.62,179.04,559.04,155,535c-2.31-1.98-4.62-3.96-7-6C80.77,452.17,59.39,349.94,89,252c18.13-46.9,47.02-90.85,87-122c1.94-1.59,3.88-3.18,5.88-4.81C257.07,70.44,403.92,44.92,477,118Z";

export const CROWDUP_SYMBOL_INNER_TRANSFORM =
  "scale(0.19723865877712032) translate(-76 -68)";

export function getCrowdUpBadgeTransform(
  center: number,
  badgeSize: number,
): string {
  const s = (badgeSize * 0.72) / 212;
  const tx = center - 100 * s;
  const ty = center - 52.4655 * s;
  return `translate(${tx} ${ty}) scale(${s})`;
}

const CORNER_COLORS = ["#E23744", "#2563EB", "#16A34A"] as const;

export interface QrMatrix {
  n: number;
  isDark: (r: number, c: number) => boolean;
}

export function getQrMatrix(text: string): QrMatrix {
  const safeText = text.trim() || "https://crowdup.bio";
  try {
    const qr = qrcode(0, "H");
    qr.addData(safeText);
    qr.make();
    const n = qr.getModuleCount();
    return {
      n,
      isDark: (r: number, c: number) => qr.isDark(r, c),
    };
  } catch {
    return {
      n: 29,
      isDark: (r: number, c: number) =>
        (r * 131 + c * 71 + r * c * 17 + 7) % 7 < 3,
    };
  }
}

export interface QrGeometry {
  n: number;
  pad: number;
  size: number;
  badgeSize: number;
  badgeStart: number;
  hasBadge: boolean;
  darkPoints: Array<[number, number]>;
  modules: Array<{ x: number; y: number }>;
  eyes: Array<{ ex: number; ey: number; color: string }>;
  rx: number;
  ri: number;
  fillRef: string;
  shineTokens: string[];
  shineOpacity: string;
  shineDuration: string;
}

export function computeQrGeometry(
  q: QrCodeSettings,
  url: string,
  gradientId: string,
): QrGeometry {
  const matrix = getQrMatrix(url);
  const n = matrix.n;
  const pad = 2;
  const size = n + pad * 2;
  const hasBadge = q.badge !== "none";
  const badgeSize = hasBadge ? Math.round(n * 0.25) : 0;
  const badgeStart = Math.floor((n - badgeSize) / 2);
  const fillRef = q.gradient ? `url(#${gradientId})` : q.fgColor;

  const isEye = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);

  const modules: Array<{ x: number; y: number }> = [];
  const darkPoints: Array<[number, number]> = [];

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (
        !matrix.isDark(r, c) ||
        isEye(r, c) ||
        (hasBadge &&
          r >= badgeStart &&
          r < badgeStart + badgeSize &&
          c >= badgeStart &&
          c < badgeStart + badgeSize)
      ) {
        continue;
      }
      const x = c + pad;
      const y = r + pad;
      darkPoints.push([x, y]);
      modules.push({ x, y });
    }
  }

  const rx = q.eyeStyle === "circle" ? 3 : q.eyeStyle === "rounded" ? 1.8 : 0;
  const ri = q.eyeStyle === "circle" ? 1.5 : q.eyeStyle === "rounded" ? 0.9 : 0;
  const eyePositions: Array<[number, number]> = [
    [0, 0],
    [n - 7, 0],
    [0, n - 7],
  ];
  const eyes = eyePositions.map(([px, py], idx) => ({
    ex: px + pad,
    ey: py + pad,
    color: q.colorfulCorners ? CORNER_COLORS[idx] : fillRef,
  }));

  const shineOpacity = (0.22 + (q.shineStrength ?? 70) * 0.0068).toFixed(2);
  const shineDuration = (4.4 - (q.shineSpeed ?? 50) * 0.036).toFixed(2);
  const shineTokens =
    q.shineTint === "gold"
      ? ["#FFE7A0"]
      : q.shineTint === "prism"
        ? ["#FF7AD9", "#FFE66D", "#5BE7FF"]
        : ["#FFFFFF"];

  return {
    n,
    pad,
    size,
    badgeSize,
    badgeStart,
    hasBadge,
    darkPoints,
    modules,
    eyes,
    rx,
    ri,
    fillRef,
    shineTokens,
    shineOpacity,
    shineDuration,
  };
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildQrSvgString(
  q: QrCodeSettings,
  url: string,
  initialChar: string,
  options?: { width?: number; idPrefix?: string },
): string {
  const gradId = `${options?.idPrefix ?? "qr-export"}-g`;
  const geo = computeQrGeometry({ ...q, shine: "off" }, url, gradId);
  const { n, pad, size, badgeSize, hasBadge, modules, eyes, rx, ri, fillRef } =
    geo;

  const moduleSvg = modules
    .map(({ x, y }) => {
      if (q.moduleStyle === "dots") {
        return `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.44"/>`;
      }
      if (q.moduleStyle === "rounded") {
        return `<rect x="${x + 0.04}" y="${y + 0.04}" width="0.92" height="0.92" rx="0.32"/>`;
      }
      if (q.moduleStyle === "diamond") {
        return `<path d="M${x + 0.5} ${y - 0.04}l.54 .54l-.54 .54l-.54 -.54z"/>`;
      }
      return `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`;
    })
    .join("");

  const eyesSvg = eyes
    .map(
      ({ ex, ey, color }) =>
        `<rect x="${ex + 0.5}" y="${ey + 0.5}" width="6" height="6" rx="${rx}" fill="none" stroke="${color}" stroke-width="1"/>` +
        `<rect x="${ex + 2}" y="${ey + 2}" width="3" height="3" rx="${ri}" fill="${color}"/>`,
    )
    .join("");

  let badgeSvg = "";
  if (hasBadge) {
    const cx = pad + n / 2;
    const innerBadge =
      q.badge === "mark"
        ? `<g transform="${getCrowdUpBadgeTransform(cx, badgeSize)}"><path transform="${CROWDUP_SYMBOL_INNER_TRANSFORM}" fill="${q.fgColor}" fill-rule="evenodd" d="${CROWDUP_SYMBOL_PATH}"/></g>`
        : `<text x="${cx}" y="${cx}" dy=".35em" text-anchor="middle" font-size="${badgeSize * 0.78}" font-family="Georgia,serif" fill="${q.fgColor}">${escapeXml((initialChar || "C").charAt(0).toUpperCase())}</text>`;
    badgeSvg = `<circle cx="${cx}" cy="${cx}" r="${badgeSize / 2 + 0.2}" fill="${q.bgColor}"/>${innerBadge}`;
  }

  const inner =
    `<defs><linearGradient id="${gradId}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${size}" y2="${size}">` +
    `<stop offset="0" stop-color="${q.fgColor}"/><stop offset="1" stop-color="${q.fgColor2}"/>` +
    `</linearGradient></defs>` +
    `<rect width="${size}" height="${size}" rx="1.4" fill="${q.bgColor}"/>` +
    `<g fill="${fillRef}">${moduleSvg}</g>${eyesSvg}${badgeSvg}`;

  const w = options?.width;
  const dimAttr = w ? ` width="${w}" height="${w}"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"${dimAttr}>${inner}</svg>`;
}

export async function verifyQrScannable(
  q: QrCodeSettings,
  url: string,
  initialChar: string,
): Promise<boolean | null> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }

  const width = 420;
  const height = 420;
  const svgString = buildQrSvgString(q, url, initialChar, { width });

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const imageData = ctx.getImageData(0, 0, width, height);
        const decoded = jsQR(imageData.data, imageData.width, imageData.height);
        resolve(Boolean(decoded && decoded.data === url));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
  });
}
