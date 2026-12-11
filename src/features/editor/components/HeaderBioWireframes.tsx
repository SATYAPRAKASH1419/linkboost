"use client";

import type { FrameShape, HeaderLayout } from "@/features/editor/types";

export function ToggleSwitch({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`w-11 h-6 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 ${
        checked
          ? "bg-stone-900 dark:bg-rose-600"
          : "bg-stone-300 dark:bg-zinc-700"
      }`}
    >
      <span
        className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function HiddenFieldPrompt({
  value,
  visible,
  onEnable,
}: {
  value: string;
  visible: boolean;
  onEnable: () => void;
}) {
  if (!value.trim() || visible) return null;
  return (
    <div className="flex items-center justify-between gap-2 rounded-lg bg-surface-panel/70 px-2.5 py-1 text-[11px] text-text-muted">
      <span>Hidden on public page</span>
      <button
        type="button"
        onClick={onEnable}
        className="font-semibold text-text-primary underline underline-offset-2 hover:text-brand"
      >
        Enable visibility
      </button>
    </div>
  );
}

export function FrameShapeGlyph({
  shape,
  active,
}: {
  shape: FrameShape;
  active: boolean;
}) {
  const fill = active ? "var(--color-ink)" : "var(--color-text-subtle)";
  if (shape === "arch") {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M5 11a7 7 0 0 1 14 0v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"
          fill={fill}
          opacity={active ? 1 : 0.65}
        />
      </svg>
    );
  }
  if (shape === "capsule") {
    return (
      <svg className="w-7 h-5" viewBox="0 0 28 20" aria-hidden="true">
        <rect
          x="2"
          y="3"
          width="24"
          height="14"
          rx="7"
          transform="rotate(-6 14 10)"
          fill={fill}
          opacity={active ? 1 : 0.65}
        />
      </svg>
    );
  }
  if (shape === "seal") {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2l2.1 1.7 2.7-.3 1.1 2.5 2.5 1.1-.3 2.7L22 12l-1.9 2.3.3 2.7-2.5 1.1-1.1 2.5-2.7-.3L12 22l-2.1-1.7-2.7.3-1.1-2.5-2.5-1.1.3-2.7L2 12l1.9-2.3-.3-2.7 2.5-1.1 1.1-2.5 2.7.3z"
          fill={fill}
          opacity={active ? 1 : 0.65}
        />
      </svg>
    );
  }
  if (shape === "prism") {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" aria-hidden="true">
        <polygon
          points="8,2 16,2 22,8 22,16 16,22 8,22 2,16 2,8"
          fill={fill}
          opacity={active ? 1 : 0.65}
        />
      </svg>
    );
  }
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="6"
        fill={fill}
        opacity={active ? 1 : 0.65}
      />
    </svg>
  );
}

export function HeaderWireframe({
  id,
  active,
  accentColor,
}: {
  id: HeaderLayout;
  active: boolean;
  accentColor: string;
}) {
  const accent = active
    ? "bg-brand/25 border-brand/45"
    : "bg-surface-subtle border-border-subtle";
  const bar = active ? "bg-ink" : "bg-text-subtle/50";
  const muted = active ? "bg-ink/35" : "bg-text-subtle/30";

  if (id === "frosted") {
    return (
      <div
        className="relative flex h-10 w-full items-center justify-center rounded-md p-1.5 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${accentColor}38, rgba(226,55,68,0.22))`,
        }}
      >
        <div className="flex w-full items-center gap-1.5 rounded-sm bg-white/85 px-1.5 py-1 border border-white backdrop-blur-xs">
          <div className={`h-4 w-4 shrink-0 rounded-full border ${accent}`} />
          <div className={`h-1.5 flex-1 rounded-full ${bar}`} />
        </div>
      </div>
    );
  }
  if (id === "cinema") {
    return (
      <div
        className="relative h-10 w-full rounded-md overflow-hidden"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${accentColor}55, #18181B)`,
        }}
      >
        <div className="absolute inset-x-0 bottom-0 h-5 bg-linear-to-t from-black/75 to-transparent" />
        <div className="absolute inset-x-2 bottom-1.5 h-1.5 rounded-full bg-white/90" />
      </div>
    );
  }
  if (id === "floating_dock") {
    return (
      <div className="relative h-10 w-full flex flex-col justify-end">
        <div
          className="h-6 w-full rounded-t-md opacity-80"
          style={{ backgroundColor: accentColor }}
        />
        <div className="-mt-3 mx-1.5 flex items-center gap-1.5 rounded-md bg-surface-card p-1 border border-border-default shadow-xs">
          <div
            className={`h-3.5 w-3.5 shrink-0 rounded-full border ${accent}`}
          />
          <div className={`h-1.5 flex-1 rounded-full ${bar}`} />
        </div>
      </div>
    );
  }
  if (id === "glass_banner") {
    return (
      <div
        className="relative flex h-10 w-full items-end rounded-md p-1 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${accentColor}88, #18181B)`,
        }}
      >
        <div className="flex w-full items-center gap-1.5 rounded-sm bg-white/25 px-1.5 py-1 border border-white/35 backdrop-blur-xs">
          <div className="h-3 w-3 shrink-0 rounded-full bg-white/90" />
          <div className="h-1.5 flex-1 rounded-full bg-white/85" />
        </div>
      </div>
    );
  }
  if (id === "gallery_frame") {
    return (
      <div className="flex h-10 w-full items-center justify-center">
        <div className="rounded-md bg-white p-1 border border-border-default shadow-xs">
          <div className="h-6 w-8 rounded-xs bg-linear-to-br from-wine/30 to-brand/20" />
        </div>
      </div>
    );
  }
  if (id === "mesh_glow") {
    return (
      <div className="relative flex h-10 w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-md">
        <div
          className="absolute h-8 w-14 rounded-full blur-md opacity-45"
          style={{
            background: `radial-gradient(circle, ${accentColor}, #E23744)`,
          }}
        />
        <div
          className={`relative z-10 h-5 w-5 rounded-full border-2 border-white ${accent}`}
        />
        <div className={`relative z-10 h-1.5 w-9 rounded-full ${bar}`} />
      </div>
    );
  }
  if (id === "prism_glass") {
    return (
      <div
        className="relative flex h-10 w-full items-center justify-center rounded-md p-1.5 overflow-hidden"
        style={{
          background: `linear-gradient(120deg, ${accentColor}40, #18181B25)`,
        }}
      >
        <div className="flex w-full items-center gap-1.5 rounded-sm bg-white/85 px-1.5 py-1 border border-white">
          <div className={`h-4 w-4 shrink-0 rounded-md border ${accent}`} />
          <div className="h-4 w-px bg-border-default" />
          <div className="flex-1 space-y-1">
            <div className={`h-1.5 w-full rounded-full ${bar}`} />
            <div className={`h-1 w-2/3 rounded-full ${muted}`} />
          </div>
        </div>
      </div>
    );
  }
  if (id === "halo_blur") {
    return (
      <div className="relative flex h-10 w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-md">
        <div
          className="absolute h-9 w-9 rounded-full blur-sm opacity-45"
          style={{ backgroundColor: accentColor }}
        />
        <div
          className={`relative z-10 h-5 w-5 rounded-full border-2 border-white ${accent}`}
        />
        <div className={`relative z-10 h-1.5 w-9 rounded-full ${bar}`} />
      </div>
    );
  }
  if (id === "velvet_fade") {
    return (
      <div
        className="relative h-10 w-full rounded-md overflow-hidden"
        style={{
          background: `linear-gradient(to bottom, ${accentColor}cc, transparent)`,
        }}
      >
        <div className="mx-auto mt-1.5 h-1.5 w-7 rounded-full bg-white/75" />
        <div className="mx-auto mt-3 h-1.5 w-11 rounded-full bg-ink/80" />
      </div>
    );
  }
  if (id === "obsidian_glass") {
    return (
      <div
        className="relative flex h-10 w-full items-center justify-center rounded-md p-1.5 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${accentColor}66, #18181B)`,
        }}
      >
        <div className="flex w-full items-center gap-1.5 rounded-sm bg-ink/80 px-1.5 py-1 border border-white/20">
          <div className="h-4 w-4 shrink-0 rounded-full bg-white/20 border border-white/40" />
          <div className="h-1.5 flex-1 rounded-full bg-white/85" />
        </div>
      </div>
    );
  }
  if (id === "spotlight") {
    return (
      <div className="w-full space-y-1.5">
        <div
          className={`h-8 w-full rounded-t-md border ${accent} bg-linear-to-b from-wine/30 to-transparent`}
        />
        <div className={`mx-auto h-1.5 w-10 rounded-full ${bar}`} />
      </div>
    );
  }
  if (id === "banner") {
    return (
      <div className="w-full space-y-1.5">
        <div className="relative h-6 w-full rounded-md bg-wine/25 border border-wine/20">
          <div
            className={`absolute -bottom-2 left-1/2 -translate-x-1/2 h-4.5 w-4.5 rounded-full border-2 border-surface-card ${accent}`}
          />
        </div>
        <div className={`mx-auto mt-2.5 h-1.5 w-10 rounded-full ${bar}`} />
      </div>
    );
  }
  if (id === "framed") {
    return (
      <div className="flex w-full flex-col items-center gap-1.5">
        <div className={`h-6.5 w-6.5 rounded-lg border ${accent} rotate-3`} />
        <div className={`h-1.5 w-10 rounded-full ${bar}`} />
      </div>
    );
  }
  if (id === "minimal") {
    return (
      <div className="flex w-full items-center gap-2 px-1">
        <div className={`h-6.5 w-6.5 shrink-0 rounded-full border ${accent}`} />
        <div className="flex-1 space-y-1.5">
          <div className={`h-1.5 w-3/4 rounded-full ${bar}`} />
          <div className={`h-1.5 w-1/2 rounded-full ${muted}`} />
        </div>
      </div>
    );
  }
  return (
    <div className="flex w-full flex-col items-center gap-1.5">
      <div className={`h-6 w-6 rounded-full border ${accent}`} />
      <div className={`h-1.5 w-10 rounded-full ${bar}`} />
      <div className={`h-1 w-12 rounded-full ${muted}`} />
    </div>
  );
}
