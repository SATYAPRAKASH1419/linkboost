"use client";

import { useId, useMemo } from "react";
import type { QrCodeSettings } from "@/features/editor/types";
import { computeQrGeometry } from "@/features/editor/data/qrUtils";
import {
  CROWDUP_SYMBOL_INNER_TRANSFORM,
  CROWDUP_SYMBOL_PATH,
  getCrowdUpBadgeTransform,
} from "@/features/editor/data/qrUtils";

interface QrCodeSvgProps {
  settings: QrCodeSettings;
  url: string;
  initialChar?: string;
  still?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function QrCodeSvg({
  settings,
  url,
  initialChar = "L",
  still = false,
  className = "",
  ariaLabel = "QR code for public page",
}: QrCodeSvgProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `qrg-${uid}`;
  const maskId = `qrm-${uid}`;
  const shineGradId = `qrs-${uid}`;

  const geo = useMemo(
    () => computeQrGeometry(settings, url, gradId),
    [settings, url, gradId],
  );

  const {
    n,
    pad,
    size,
    badgeSize,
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
  } = geo;

  const sparklePoints = useMemo(() => {
    if (still || settings.shine !== "sparkle" || darkPoints.length === 0) {
      return [];
    }
    const count = 3 + Math.round(((settings.shineStrength ?? 70) / 100) * 6);
    const step = Math.max(1, Math.floor(darkPoints.length / count));
    return darkPoints.filter((_, i) => i % step === 0).slice(0, count);
  }, [still, settings.shine, settings.shineStrength, darkPoints]);

  const badgeCenter = pad + n / 2;

  const innerContent = (
    <>
      <defs>
        <linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2={size}
          y2={size}
        >
          <stop offset="0" stopColor={settings.fgColor} />
          <stop offset="1" stopColor={settings.fgColor2} />
        </linearGradient>

        {!still && settings.shine === "sweep" && (
          <>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={size}
              height={size}
            >
              <g fill="#ffffff">
                {modules.map(({ x, y }, idx) =>
                  settings.moduleStyle === "dots" ? (
                    <circle key={idx} cx={x + 0.5} cy={y + 0.5} r={0.44} />
                  ) : settings.moduleStyle === "rounded" ? (
                    <rect
                      key={idx}
                      x={x + 0.04}
                      y={y + 0.04}
                      width={0.92}
                      height={0.92}
                      rx={0.32}
                    />
                  ) : settings.moduleStyle === "diamond" ? (
                    <path
                      key={idx}
                      d={`M${x + 0.5} ${y - 0.04}l.54 .54l-.54 .54l-.54 -.54z`}
                    />
                  ) : (
                    <rect key={idx} x={x} y={y} width={1.02} height={1.02} />
                  ),
                )}
              </g>
              {eyes.map(({ ex, ey }, idx) => (
                <g key={idx}>
                  <rect
                    x={ex + 0.5}
                    y={ey + 0.5}
                    width={6}
                    height={6}
                    rx={rx}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={1}
                  />
                  <rect
                    x={ex + 2}
                    y={ey + 2}
                    width={3}
                    height={3}
                    rx={ri}
                    fill="#ffffff"
                  />
                </g>
              ))}
            </mask>
            <linearGradient id={shineGradId} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              {shineTokens.map((token, idx) => (
                <stop
                  key={idx}
                  offset={((idx + 1) / (shineTokens.length + 1)).toFixed(2)}
                  stopColor={token}
                  stopOpacity={shineOpacity}
                />
              ))}
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </>
        )}
      </defs>

      <rect width={size} height={size} rx={1.4} fill={settings.bgColor} />

      <g fill={fillRef}>
        {modules.map(({ x, y }, idx) =>
          settings.moduleStyle === "dots" ? (
            <circle key={idx} cx={x + 0.5} cy={y + 0.5} r={0.44} />
          ) : settings.moduleStyle === "rounded" ? (
            <rect
              key={idx}
              x={x + 0.04}
              y={y + 0.04}
              width={0.92}
              height={0.92}
              rx={0.32}
            />
          ) : settings.moduleStyle === "diamond" ? (
            <path
              key={idx}
              d={`M${x + 0.5} ${y - 0.04}l.54 .54l-.54 .54l-.54 -.54z`}
            />
          ) : (
            <rect key={idx} x={x} y={y} width={1.02} height={1.02} />
          ),
        )}
      </g>

      {eyes.map(({ ex, ey, color }, idx) => (
        <g key={idx}>
          <rect
            x={ex + 0.5}
            y={ey + 0.5}
            width={6}
            height={6}
            rx={rx}
            fill="none"
            stroke={color}
            strokeWidth={1}
          />
          <rect
            x={ex + 2}
            y={ey + 2}
            width={3}
            height={3}
            rx={ri}
            fill={color}
          />
        </g>
      ))}

      {hasBadge && (
        <g>
          <circle
            cx={badgeCenter}
            cy={badgeCenter}
            r={badgeSize / 2 + 0.2}
            fill={settings.bgColor}
          />
          {settings.badge === "mark" ? (
            <g transform={getCrowdUpBadgeTransform(badgeCenter, badgeSize)}>
              <path
                transform={CROWDUP_SYMBOL_INNER_TRANSFORM}
                fill={settings.fgColor}
                fillRule="evenodd"
                d={CROWDUP_SYMBOL_PATH}
              />
            </g>
          ) : (
            <text
              x={badgeCenter}
              y={badgeCenter}
              dy=".35em"
              textAnchor="middle"
              fontSize={badgeSize * 0.78}
              fontFamily="Georgia, serif"
              fill={settings.fgColor}
            >
              {(initialChar || "L").charAt(0).toUpperCase()}
            </text>
          )}
        </g>
      )}

      {!still && settings.shine === "sweep" && (
        <g mask={`url(#${maskId})`}>
          <polygon
            className="qr-shine-sweep"
            style={{ animationDuration: `${shineDuration}s` }}
            points={`0,-3 10,-3 -1,${size + 3} -11,${size + 3}`}
            fill={`url(#${shineGradId})`}
          />
        </g>
      )}

      {!still &&
        settings.shine === "sparkle" &&
        sparklePoints.map(([px, py], idx) => (
          <g key={idx} transform={`translate(${px + 0.5} ${py + 0.5})`}>
            <path
              className="qr-shine-sparkle"
              style={{
                animationDuration: `${(Number(shineDuration) * 0.55 + 1).toFixed(2)}s`,
                animationDelay: `-${(idx * 0.63).toFixed(2)}s`,
              }}
              fill={shineTokens[idx % shineTokens.length]}
              d="M0 -1L.22 -.22L1 0L.22 .22L0 1L-.22 .22L-1 0L-.22 -.22Z"
            />
          </g>
        ))}
    </>
  );

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${size} ${size}`}
      className={`block w-full h-auto overflow-visible ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      {innerContent}
    </svg>
  );
}
