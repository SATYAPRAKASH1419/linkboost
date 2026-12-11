"use client";

import { useState } from "react";
import type { TrendPoint } from "@/features/analytics/types";

interface AnalyticsChartProps {
  data: TrendPoint[];
  primaryLabel: string;
  secondaryLabel: string;
  formatPrimary?: (value: number) => string;
  formatSecondary?: (value: number) => string;
  height?: number;
}

export function AnalyticsChart({
  data,
  primaryLabel,
  secondaryLabel,
  formatPrimary = (v) => v.toLocaleString("en-IN"),
  formatSecondary = (v) => v.toLocaleString("en-IN"),
  height = 220,
}: AnalyticsChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (data.length === 0) {
    return null;
  }

  const width = 760;
  const padLeft = 16;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxPrimary = Math.max(1, ...data.map((d) => d.primary));
  const maxSecondary = Math.max(1, ...data.map((d) => d.secondary));

  const getX = (index: number) =>
    data.length === 1
      ? padLeft + plotW / 2
      : padLeft + (index / (data.length - 1)) * plotW;

  const getPrimaryY = (val: number) =>
    padTop + plotH - (val / maxPrimary) * plotH;
  const getSecondaryY = (val: number) =>
    padTop + plotH - (val / maxSecondary) * (plotH * 0.78);

  const primaryPoints = data
    .map((d, i) => `${getX(i)},${getPrimaryY(d.primary)}`)
    .join(" ");
  const secondaryPoints = data
    .map((d, i) => `${getX(i)},${getSecondaryY(d.secondary)}`)
    .join(" ");

  const areaPath = [
    `M ${getX(0)},${padTop + plotH}`,
    ...data.map((d, i) => `L ${getX(i)},${getPrimaryY(d.primary)}`),
    `L ${getX(data.length - 1)},${padTop + plotH}`,
    "Z",
  ].join(" ");

  const activePoint = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <div className="relative w-full">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-text-primary">
            <span className="h-2 w-2 rounded-full bg-brand" />
            {primaryLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-text-muted">
            <span className="h-2 w-2 rounded-full bg-ink/45" />
            {secondaryLabel}
          </span>
        </div>

        {activePoint && (
          <div className="flex items-center gap-3 rounded-md border border-border-subtle bg-surface-panel px-2.5 py-1 font-mono text-[11px] tabular-nums">
            <span className="font-semibold text-text-primary">
              {activePoint.label}
            </span>
            <span className="text-brand">
              {formatPrimary(activePoint.primary)}
            </span>
            <span className="text-text-secondary">
              {formatSecondary(activePoint.secondary)}{" "}
              {secondaryLabel.toLowerCase()}
            </span>
          </div>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible select-none"
        role="img"
        aria-label={`${primaryLabel} and ${secondaryLabel} chart`}
      >
        <defs>
          <linearGradient id="lb-analytics-fill" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--color-brand)"
              stopOpacity="0.18"
            />
            <stop
              offset="100%"
              stopColor="var(--color-brand)"
              stopOpacity="0.01"
            />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = padTop + plotH * ratio;
          return (
            <line
              key={ratio}
              x1={padLeft}
              y1={y}
              x2={width - padRight}
              y2={y}
              stroke="var(--color-border-subtle)"
              strokeDasharray={ratio === 1 ? undefined : "3 3"}
            />
          );
        })}

        {/* Primary area + line */}
        <path d={areaPath} fill="url(#lb-analytics-fill)" />
        <polyline
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="2.25"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={primaryPoints}
        />

        {/* Secondary dashed line */}
        <polyline
          fill="none"
          stroke="var(--color-ink)"
          strokeOpacity="0.45"
          strokeWidth="1.75"
          strokeDasharray="4 4"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={secondaryPoints}
        />

        {/* Hover guide + data points */}
        {hoveredIdx !== null && (
          <line
            x1={getX(hoveredIdx)}
            y1={padTop}
            x2={getX(hoveredIdx)}
            y2={padTop + plotH}
            stroke="var(--color-border-default)"
            strokeWidth="1"
          />
        )}

        {data.map((point, idx) => {
          const cx = getX(idx);
          const cy1 = getPrimaryY(point.primary);
          const cy2 = getSecondaryY(point.secondary);
          const isHovered = hoveredIdx === idx;
          const sliceWidth = plotW / Math.max(1, data.length);

          return (
            <g key={point.label}>
              <text
                x={cx}
                y={height - 8}
                textAnchor="middle"
                className="fill-text-muted font-mono text-[10px]"
              >
                {point.label}
              </text>

              <circle
                cx={cx}
                cy={cy2}
                r={isHovered ? 4 : 2.5}
                className="fill-ink/60 stroke-white"
                strokeWidth="1.5"
              />
              <circle
                cx={cx}
                cy={cy1}
                r={isHovered ? 5 : 3}
                className="fill-brand stroke-white"
                strokeWidth="1.75"
              />

              <rect
                x={cx - sliceWidth / 2}
                y={padTop}
                width={sliceWidth}
                height={plotH + 24}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
