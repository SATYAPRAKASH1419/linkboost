"use client";

import type {
  AnnouncementPosition,
  AnnouncementStyle,
} from "@/features/editor/types";

export function StyleWireframe({
  style,
  active,
  bgColor,
}: {
  style: AnnouncementStyle;
  active: boolean;
  bgColor: string;
}) {
  const border = active ? "border-ink/40" : "border-border-subtle";

  if (style === "marquee") {
    return (
      <div className="flex h-10 w-full flex-col justify-center gap-1.5">
        <div
          className="flex h-3.5 w-full items-center gap-1.5 rounded-sm px-1.5 overflow-hidden"
          style={{ backgroundColor: bgColor }}
        >
          <div className="h-1 w-6 rounded-full bg-white/85" />
          <div className="h-1 w-6 rounded-full bg-white/55" />
          <div className="h-1 w-4 rounded-full bg-white/85" />
        </div>
        <div
          className={`mx-auto h-3 w-8 rounded-full border ${border} bg-surface-subtle`}
        />
      </div>
    );
  }

  if (style === "banner") {
    return (
      <div className="flex h-10 w-full flex-col justify-center gap-1.5">
        <div
          className="flex h-4 w-full items-center justify-center gap-1 rounded-sm px-2"
          style={{ backgroundColor: bgColor }}
        >
          <div className="h-1.5 w-3 rounded-xs bg-white/40" />
          <div className="h-1 w-10 rounded-full bg-white/90" />
        </div>
        <div
          className={`mx-auto h-3 w-8 rounded-full border ${border} bg-surface-subtle`}
        />
      </div>
    );
  }

  if (style === "pill") {
    return (
      <div className="flex h-10 w-full flex-col items-center justify-center gap-1.5">
        <div
          className="flex h-4.5 w-4/5 items-center justify-center gap-1 rounded-full px-2"
          style={{ backgroundColor: bgColor }}
        >
          <div className="h-1.5 w-1.5 rounded-full bg-white/90" />
          <div className="h-1 w-9 rounded-full bg-white/90" />
        </div>
        <div
          className={`h-2.5 w-7 rounded-full border ${border} bg-surface-subtle`}
        />
      </div>
    );
  }

  if (style === "glass_ribbon") {
    return (
      <div
        className="flex h-10 w-full items-center justify-center rounded-md p-1.5"
        style={{
          background: `linear-gradient(135deg, ${bgColor}55, rgba(226,55,68,0.22))`,
        }}
      >
        <div className="flex w-full items-center gap-1.5 rounded-sm bg-white/75 px-1.5 py-1 border border-white backdrop-blur-xs">
          <div className="h-1.5 w-3 rounded-xs bg-ink/30" />
          <div className="h-1.5 flex-1 rounded-full bg-ink/80" />
        </div>
      </div>
    );
  }

  if (style === "pulse_live") {
    return (
      <div className="flex h-10 w-full items-center justify-center">
        <div
          className="flex h-5 w-full items-center justify-center gap-1.5 rounded-full px-2"
          style={{ backgroundColor: bgColor }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <div className="h-1 w-10 rounded-full bg-white/90" />
        </div>
      </div>
    );
  }

  if (style === "gradient_glow") {
    return (
      <div className="flex h-10 w-full items-center justify-center">
        <div
          className="flex w-full items-center justify-between gap-1.5 rounded-md px-2 py-1.5 shadow-xs"
          style={{ background: `linear-gradient(135deg, ${bgColor}, #E23744)` }}
        >
          <div className="h-1 w-9 rounded-full bg-white/90" />
          <div className="h-2.5 w-4 rounded-sm bg-white/85" />
        </div>
      </div>
    );
  }

  if (style === "countdown") {
    return (
      <div className="flex h-10 w-full items-center justify-center">
        <div
          className="flex w-full items-center justify-between gap-1 rounded-md px-2 py-1.5 border border-white/15"
          style={{ backgroundColor: bgColor }}
        >
          <div className="h-2.5 w-5 rounded-xs bg-brand" />
          <div className="h-1 w-7 rounded-full bg-white/90" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-10 w-full items-center justify-center">
      <div
        className="flex w-full items-center justify-between gap-1.5 rounded-md px-2 py-1.5"
        style={{ backgroundColor: bgColor }}
      >
        <div className="space-y-1 flex-1">
          <div className="h-1 w-3/4 rounded-full bg-white/90" />
          <div className="h-1 w-1/2 rounded-full bg-white/55" />
        </div>
        <div className="h-3 w-5 shrink-0 rounded-sm bg-white/85" />
      </div>
    </div>
  );
}

export function PositionWireframe({
  position,
  bgColor,
}: {
  position: AnnouncementPosition;
  bgColor: string;
}) {
  return (
    <div className="flex h-11 w-9 flex-col justify-between rounded-md border border-border-default bg-surface-card p-1">
      {position === "top" ? (
        <div
          className="h-1.5 w-full rounded-xs"
          style={{ backgroundColor: bgColor }}
        />
      ) : (
        <div className="h-1.5 w-full rounded-xs bg-transparent" />
      )}

      <div className="mx-auto h-2.5 w-2.5 rounded-full bg-surface-subtle border border-border-default" />

      {position === "below_header" && (
        <div
          className="h-1.5 w-full rounded-xs"
          style={{ backgroundColor: bgColor }}
        />
      )}

      <div className="space-y-0.5">
        <div className="h-1 w-full rounded-full bg-surface-subtle" />
        <div className="h-1 w-full rounded-full bg-surface-subtle" />
      </div>

      {position === "bottom" && (
        <div
          className="h-1.5 w-full rounded-xs"
          style={{ backgroundColor: bgColor }}
        />
      )}
    </div>
  );
}
