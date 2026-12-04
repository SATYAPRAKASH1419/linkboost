import qrcode from 'qrcode-generator';
import jsQR from 'jsqr';
import type { QrCodeSettings } from '../types';

const CORNER_COLORS = ['#E23744', '#2563EB', '#16A34A'] as const;

export interface QrMatrix {
  n: number;
  isDark: (r: number, c: number) => boolean;
}

export function getQrMatrix(text: string): QrMatrix {
  const safeText = text.trim() || 'https://linkboost.bio';
  try {
    const qr = qrcode(0, 'H');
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
      isDark: (r: number, c: number) => (r * 131 + c * 71 + r * c * 17 + 7) % 7 < 3,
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
  const hasBadge = q.badge !== 'none';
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
        (hasBadge && r >= badgeStart && r < badgeStart + badgeSize && c >= badgeStart && c < badgeStart + badgeSize)
      ) {
        continue;
      }
      const x = c + pad;
      const y = r + pad;
      darkPoints.push([x, y]);
      modules.push({ x, y });
    }
  }

  const rx = q.eyeStyle === 'circle' ? 3 : q.eyeStyle === 'rounded' ? 1.8 : 0;
  const ri = q.eyeStyle === 'circle' ? 1.5 : q.eyeStyle === 'rounded' ? 0.9 : 0;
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
    q.shineTint === 'gold'
      ? ['#FFE7A0']
      : q.shineTint === 'prism'
        ? ['#FF7AD9', '#FFE66D', '#5BE7FF']
        : ['#FFFFFF'];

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
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildQrSvgString(
  q: QrCodeSettings,
  url: string,
  initialChar: string,
  options?: { width?: number; idPrefix?: string },
): string {
  const gradId = `${options?.idPrefix ?? 'qr-export'}-g`;
  const geo = computeQrGeometry({ ...q, shine: 'off' }, url, gradId);
  const { n, pad, size, badgeSize, hasBadge, modules, eyes, rx, ri, fillRef } = geo;

  const moduleSvg = modules
    .map(({ x, y }) => {
      if (q.moduleStyle === 'dots') {
        return `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.44"/>`;
      }
      if (q.moduleStyle === 'rounded') {
        return `<rect x="${x + 0.04}" y="${y + 0.04}" width="0.92" height="0.92" rx="0.32"/>`;
      }
      if (q.moduleStyle === 'diamond') {
        return `<path d="M${x + 0.5} ${y - 0.04}l.54 .54l-.54 .54l-.54 -.54z"/>`;
      }
      return `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`;
    })
    .join('');

  const eyesSvg = eyes
    .map(
      ({ ex, ey, color }) =>
        `<rect x="${ex + 0.5}" y="${ey + 0.5}" width="6" height="6" rx="${rx}" fill="none" stroke="${color}" stroke-width="1"/>` +
        `<rect x="${ex + 2}" y="${ey + 2}" width="3" height="3" rx="${ri}" fill="${color}"/>`,
    )
    .join('');

  let badgeSvg = '';
  if (hasBadge) {
    const cx = pad + n / 2;
    const s0 = (badgeSize * 0.62) / 32;
    const innerBadge =
      q.badge === 'mark'
        ? `<g transform="translate(${cx - 16 * s0} ${cx - 16 * s0}) scale(${s0})" fill="none" stroke="${q.fgColor}" stroke-width="3.6" stroke-linecap="round"><path d="M13.5 18.5l-2.2 2.2a3.3 3.3 0 0 1-4.7-4.7l3.6-3.6a3.3 3.3 0 0 1 4.7 0"/><path d="M18.5 13.5l2.2-2.2a3.3 3.3 0 0 1 4.7 4.7l-3.6 3.6a3.3 3.3 0 0 1-4.7 0"/></g>`
        : `<text x="${cx}" y="${cx}" dy=".35em" text-anchor="middle" font-size="${badgeSize * 0.78}" font-family="Georgia,serif" fill="${q.fgColor}">${escapeXml((initialChar || 'L').charAt(0).toUpperCase())}</text>`;
    badgeSvg = `<circle cx="${cx}" cy="${cx}" r="${badgeSize / 2 + 0.2}" fill="${q.bgColor}"/>${innerBadge}`;
  }

  const inner =
    `<defs><linearGradient id="${gradId}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${size}" y2="${size}">` +
    `<stop offset="0" stop-color="${q.fgColor}"/><stop offset="1" stop-color="${q.fgColor2}"/>` +
    `</linearGradient></defs>` +
    `<rect width="${size}" height="${size}" rx="1.4" fill="${q.bgColor}"/>` +
    `<g fill="${fillRef}">${moduleSvg}</g>${eyesSvg}${badgeSvg}`;

  const w = options?.width;
  const dimAttr = w ? ` width="${w}" height="${w}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"${dimAttr}>${inner}</svg>`;
}

export async function verifyQrScannable(
  q: QrCodeSettings,
  url: string,
  initialChar: string,
): Promise<boolean | null> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return null;
  }

  const width = 420;
  const height = 420;
  const svgString = buildQrSvgString(q, url, initialChar, { width });

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = '#ffffff';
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
