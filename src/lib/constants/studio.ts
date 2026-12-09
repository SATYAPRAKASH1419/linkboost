import type {
  DesignPanel,
  EditorTab,
} from "@/components/dashboard/editor/types";

export type StudioDeviceMode = "mobile" | "tablet" | "desktop";
export type PublishStatus = "idle" | "publishing" | "published" | "error";

export const STUDIO_ROUTES = {
  dashboard: "/dashboard",
  editor: "/dashboard/editor",
} as const;

export const STUDIO_CHAPTERS: readonly { id: EditorTab; label: string }[] = [
  { id: "blocks", label: "Blocks" },
  { id: "header", label: "Identity" },
  { id: "themes", label: "Appearance" },
  { id: "ticker", label: "Spotlight" },
  { id: "share", label: "Share Card" },
];

export const STUDIO_DESIGN_SUBTABS: readonly {
  id: DesignPanel;
  label: string;
}[] = [
  { id: "theme", label: "Themes" },
  { id: "wallpaper", label: "Canvas" },
  { id: "buttons", label: "Buttons" },
  { id: "text", label: "Type" },
  { id: "colors", label: "Tokens" },
];

export const STUDIO_DEVICES: readonly {
  id: StudioDeviceMode;
  label: string;
}[] = [
  { id: "mobile", label: "Mobile" },
  { id: "tablet", label: "Tablet" },
  { id: "desktop", label: "Desktop" },
];

export const STUDIO_LIMITS = {
  defaultZoom: 0.95,
  minZoom: 0.5,
  maxZoom: 1.15,
  zoomStep: 0.1,
  defaultInspectorWidth: 400,
  minInspectorWidth: 340,
  inspectorKeyStep: 16,
  clipboardFeedbackMs: 1800,
  publishResetMs: 2500,
  publishErrorResetMs: 3000,
} as const;

export const STUDIO_INSPECTOR_BOUNDS: Record<
  StudioDeviceMode,
  { minStageWidth: number; maxInspector: number }
> = {
  desktop: { minStageWidth: 760, maxInspector: 460 },
  tablet: { minStageWidth: 560, maxInspector: 560 },
  mobile: { minStageWidth: 380, maxInspector: 640 },
};

export function getStudioInspectorBounds(
  targetDevice: StudioDeviceMode,
  containerWidth: number,
) {
  const { minStageWidth, maxInspector } = STUDIO_INSPECTOR_BOUNDS[targetDevice];
  const max = Math.max(
    STUDIO_LIMITS.minInspectorWidth,
    Math.min(maxInspector, containerWidth - minStageWidth),
  );
  return { min: STUDIO_LIMITS.minInspectorWidth, max };
}

export function stepStudioZoom(currentZoom: number, direction: -1 | 1): number {
  const next = Number(
    (currentZoom + direction * STUDIO_LIMITS.zoomStep).toFixed(2),
  );
  return Math.max(STUDIO_LIMITS.minZoom, Math.min(STUDIO_LIMITS.maxZoom, next));
}

export const STUDIO_COPY = {
  header: {
    brandAlt: "CrowdUp",
    brandTitle: "Return to Dashboard Overview (reveals main workspace sidebar)",
    navAriaLabel: "Page Studio sections",
    paneToggle: {
      canvas: "Edit",
      inspector: "Canvas",
    },
    publish: {
      idle: "Publish Page",
      publishing: "Publishing…",
      published: "Published",
      error: "Retry publish",
    } satisfies Record<PublishStatus, string>,
  },
  rail: {
    backToDashboard: "Back to Dashboard Sidebar",
    addBlock: "Add block to canvas",
    surpriseMe: "Shuffle artistic vibe (Surprise me)",
    flipQr: "Flip 180° to QR Share Card",
    flipQrAria: "Flip 180 degrees to QR Share Card",
    undo: "Undo",
    redo: "Redo",
    themeLight: "Switch Studio to Light Mode",
    themeDark: "Switch Studio to Dark Mode",
  },
  bottomBar: {
    deviceGroupAria: "Canvas device frame",
    zoomOut: "Zoom out",
    zoomIn: "Zoom in",
    resetViewport: "Bring into viewport",
    resetViewportTitle: "Bring device back into viewport at default size",
    preview: "Preview",
    previewTitle: "Full-screen Presentation Preview",
  },
  previewModal: {
    srTitle: "Full-screen page preview",
    deviceGroupAria: "Preview device",
    showPage: "Show Page",
    flipQr: "Flip QR",
    close: "Close",
  },
  canvas: {
    helperHint: "Click any element on the page to edit directly",
    dividerAria: "Resize inspector panel",
    dividerTitle: "Drag to resize inspector (double-click to reset)",
    publishedToastPrefix: "Changes published live to crowdup.bio/",
    status: {
      publishing: "Publishing…",
      error: "Publish failed",
      published: "Published live",
      saving: "Saving locally…",
      saved: "Saved locally",
    },
  },
  inspector: {
    appearanceTitle: "Look & Feel",
    appearanceSubtitle:
      "Materials, lighting, button physics, and editorial type.",
    reset: "Reset",
  },
} as const;
