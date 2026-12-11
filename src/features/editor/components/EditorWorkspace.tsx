"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Check,
  GripVertical,
  Moon,
  Redo2,
  RotateCw,
  Shuffle,
  Sun,
  Undo2,
} from "lucide-react";

import type { SavedPageConfig } from "@/lib/publicPageConfig";
import {
  STUDIO_COPY,
  STUDIO_DESIGN_SUBTABS,
  STUDIO_LIMITS,
  STUDIO_ROUTES,
  type PublishStatus,
} from "@/features/editor/data/studioConfig";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
  toggleAppTheme,
} from "@/lib/themeStore";
import { EditorPhonePreview } from "@/features/editor/components/EditorPhonePreview";
import { StudioHeader } from "@/features/editor/components/StudioHeader";
import { StudioToolRail } from "@/features/editor/components/StudioToolRail";
import { StudioBottomBar } from "@/features/editor/components/StudioBottomBar";
import { StudioPreviewModal } from "@/features/editor/components/StudioPreviewModal";
import {
  useHistoryLocalStorage,
  usePageConfigSync,
} from "@/features/editor/hooks/useEditorPersistence";
import { useEditorBlocks } from "@/features/editor/hooks/useEditorBlocks";
import { useEditorTheme } from "@/features/editor/hooks/useEditorTheme";
import { useStudioViewport } from "@/features/editor/hooks/useStudioViewport";
import { BlocksTab } from "@/features/editor/components/BlocksTab";
import { HeaderBioTab } from "@/features/editor/components/HeaderBioTab";
import { DropTickerTab } from "@/features/editor/components/DropTickerTab";
import { ShareTab } from "@/features/editor/components/ShareTab";
import { ThemeGalleryPanel } from "@/features/editor/components/ThemeGalleryPanel";
import { WallpaperPanel } from "@/features/editor/components/WallpaperPanel";
import { ButtonsPanel } from "@/features/editor/components/ButtonsPanel";
import { TextPanel } from "@/features/editor/components/TextPanel";
import { ColorsPanel } from "@/features/editor/components/ColorsPanel";
import { CURATED_THEME_PRESETS } from "@/features/editor/data/themeUtils";

import { DEFAULT_ANNOUNCEMENT_SETTINGS } from "@/features/editor/data/announcementConstants";
import {
  DEFAULT_ADDITIONAL_DETAILS,
  DEFAULT_AVATAR_TRANSFORM,
} from "@/features/editor/data/headerBioConstants";
import { createDefaultHeaderBioSettings } from "@/features/editor/data/headerBioLogic";
import { DEFAULT_QR_SETTINGS } from "@/features/editor/data/qrConstants";
import {
  DEFAULT_WALLPAPER_OPTIONS,
  DEFAULT_WALLPAPER_TRANSFORM,
} from "@/features/editor/data/themeConstants";
import type {
  AnnouncementSettings,
  AnnouncementStyle,
  EditorTab,
  HeaderBioSettings,
  HeaderLayout,
  QrCodeSettings,
  UserPlan,
  CornerIdx,
  CornerStyle,
} from "@/features/editor/types";

function cornerStyleFromIdx(idx: CornerIdx): CornerStyle {
  return idx >= 3 ? "pill" : "rounded";
}

interface EditorWorkspaceProps {
  username: string;
  displayName: string;
  bio: string;
  initialPageConfig?: Partial<SavedPageConfig> | null;
  userPlan?: UserPlan;
}

export function EditorWorkspace({
  username,
  displayName: initialDisplayName,
  bio: initialBio,
  initialPageConfig,
  userPlan = "free",
}: EditorWorkspaceProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawTab = searchParams.get("tab");
  const activeTab: EditorTab =
    rawTab === "header" ||
    rawTab === "themes" ||
    rawTab === "ticker" ||
    rawTab === "announcement" ||
    rawTab === "share"
      ? rawTab === "announcement"
        ? "ticker"
        : rawTab
      : "blocks";

  const {
    workspaceRef,
    device,
    setDevice,
    zoom,
    setZoom,
    pan,
    isDraggingDevice,
    isResizingInspector,
    deviceMaxInspector,
    effectiveInspectorWidth,
    setInspectorWidth,
    canResetViewport,
    handleResetViewport,
    handleDividerPointerDown,
    handleDividerPointerMove,
    handleDividerPointerEnd,
    handleDividerKeyDown,
    handleDevicePointerDown,
    handleDevicePointerMove,
    handleDevicePointerEnd,
  } = useStudioViewport();

  const appTheme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const studioDeskDark = appTheme === "dark";
  const [mobilePane, setMobilePane] = useState<"canvas" | "inspector">(
    "inspector",
  );
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

  // ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ Profile & Header ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬
  const initialHeaderBio = useMemo(() => {
    const defaults = createDefaultHeaderBioSettings(
      initialDisplayName,
      initialBio,
    );
    if (!initialPageConfig?.headerBio) return defaults;
    return {
      ...defaults,
      ...initialPageConfig.headerBio,
      avatarTransform: {
        ...DEFAULT_AVATAR_TRANSFORM,
        ...(initialPageConfig.headerBio.avatarTransform ?? {}),
      },
      details: {
        ...DEFAULT_ADDITIONAL_DETAILS,
        ...(initialPageConfig.headerBio.details ?? {}),
      },
    };
  }, [initialDisplayName, initialBio, initialPageConfig]);

  const headerBioState = useHistoryLocalStorage<HeaderBioSettings>(
    `crowdup:header-bio:${username || "default"}`,
    initialHeaderBio,
    (parsed, prev) => ({
      ...prev,
      ...parsed,
      avatarTransform: {
        ...DEFAULT_AVATAR_TRANSFORM,
        ...(parsed.avatarTransform ?? {}),
      },
      details: {
        ...DEFAULT_ADDITIONAL_DETAILS,
        ...(parsed.details ?? {}),
      },
    }),
    Boolean(initialPageConfig?.headerBio),
  );
  const headerBio = headerBioState.value;

  function handleResetAppearance() {
    headerBioState.update((prev) => ({
      ...createDefaultHeaderBioSettings(prev.displayName, prev.bio),
      displayName: prev.displayName,
      bio: prev.bio,
      avatarUrl: prev.avatarUrl,
      avatarTransform: prev.avatarTransform,
      details: prev.details,
    }));
  }

  function handleResetAvatarStyling() {
    headerBioState.update((prev) => ({
      ...prev,
      avatarSize: "md",
      avatarShape: "circle",
      avatarBorder: "none",
      avatarBorderWidth: 2,
    }));
  }

  // ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ Announcement & QR ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬
  const initialAnnouncement = useMemo(
    () => ({
      ...DEFAULT_ANNOUNCEMENT_SETTINGS,
      ...(initialPageConfig?.announcement ?? {}),
    }),
    [initialPageConfig],
  );
  const announcementState = useHistoryLocalStorage<AnnouncementSettings>(
    `crowdup:announcement:${username || "default"}`,
    initialAnnouncement,
    undefined,
    Boolean(initialPageConfig?.announcement),
  );
  const announcement = announcementState.value;

  const initialQrSettings = useMemo(
    () => ({
      ...DEFAULT_QR_SETTINGS,
      ...(initialPageConfig?.qrSettings ?? {}),
    }),
    [initialPageConfig],
  );
  const qrState = useHistoryLocalStorage<QrCodeSettings>(
    `crowdup:qr:${username || "default"}`,
    initialQrSettings,
    undefined,
    Boolean(initialPageConfig?.qrSettings),
  );
  const qrSettings = qrState.value;

  // ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ UI & Preview state ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬
  const [shareFlipped, setShareFlipped] = useState(activeTab === "share");
  const [lastSyncedTab, setLastSyncedTab] = useState(activeTab);
  if (lastSyncedTab !== activeTab) {
    setLastSyncedTab(activeTab);
    setShareFlipped(activeTab === "share");
  }

  const [publicPageModalOpen, setPublicPageModalOpen] = useState(false);
  const [previewHeaderLayout, setPreviewHeaderLayout] =
    useState<HeaderLayout | null>(null);
  const [previewAnnouncementStyle, setPreviewAnnouncementStyle] =
    useState<AnnouncementStyle | null>(null);
  const { copied, copy } = useCopyToClipboard(
    STUDIO_LIMITS.clipboardFeedbackMs,
  );
  const [publishStatus, setPublishStatus] = useState<PublishStatus>("idle");
  const [historyTargetTab, setHistoryTargetTab] = useState<EditorTab | null>(
    null,
  );

  // ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ Blocks & Theme hooks ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬
  const blocksCtrl = useEditorBlocks(
    initialPageConfig?.blocks,
    initialPageConfig?.socials,
  );
  const {
    designPanel,
    themeState,
    designState,
    designSetters,
    handleResetTheme,
  } = useEditorTheme(
    username,
    initialPageConfig,
    headerBio,
    headerBioState.update,
  );
  const theme = themeState.value;

  // ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ Full page config persistence ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬
  const pageConfigPayload: SavedPageConfig = useMemo(
    () => ({
      headerBio,
      announcement,
      blocks: blocksCtrl.blocks,
      socials: blocksCtrl.socials,
      ...theme,
      qrSettings,
    }),
    [
      headerBio,
      announcement,
      blocksCtrl.blocks,
      blocksCtrl.socials,
      theme,
      qrSettings,
    ],
  );

  usePageConfigSync(
    username,
    pageConfigPayload,
    initialPageConfig,
    (parsed) => {
      if (Array.isArray(parsed.blocks)) blocksCtrl.setBlocks(parsed.blocks);
      if (Array.isArray(parsed.socials)) blocksCtrl.setSocials(parsed.socials);
      themeState.update((prev) => ({
        selectedTheme: parsed.selectedTheme ?? prev.selectedTheme,
        wallpaperStyle: parsed.wallpaperStyle ?? prev.wallpaperStyle,
        wallpaperImageUrl: parsed.wallpaperImageUrl ?? prev.wallpaperImageUrl,
        wallpaperVideoUrl: parsed.wallpaperVideoUrl ?? prev.wallpaperVideoUrl,
        wallpaperTransform: {
          ...DEFAULT_WALLPAPER_TRANSFORM,
          ...(parsed.wallpaperTransform ?? prev.wallpaperTransform),
        },
        wallpaperOptions: {
          ...DEFAULT_WALLPAPER_OPTIONS,
          ...(parsed.wallpaperOptions ?? prev.wallpaperOptions),
        },
        bgColor: parsed.bgColor ?? prev.bgColor,
        buttonStyle: parsed.buttonStyle ?? prev.buttonStyle,
        cornerIdx: parsed.cornerIdx ?? prev.cornerIdx,
        btnShadow: parsed.btnShadow ?? prev.btnShadow,
        btnShadowColor: parsed.btnShadowColor ?? prev.btnShadowColor,
        btnColor: parsed.btnColor ?? prev.btnColor,
        btnTextColor: parsed.btnTextColor ?? prev.btnTextColor,
        pageFont: parsed.pageFont ?? prev.pageFont,
        pageTextColor: parsed.pageTextColor ?? prev.pageTextColor,
      }));
      if (parsed.qrSettings) {
        qrState.update((prev) => ({ ...prev, ...parsed.qrSettings }));
      }
    },
  );

  // ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ Derived URL & Actions ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬
  const origin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => "",
  );
  const baseUrl =
    origin || process.env.NEXT_PUBLIC_SITE_URL || "https://crowdup.bio";
  const pageUrl = username ? `${baseUrl}/${username}` : baseUrl;

  async function handleCopy() {
    if (!username) return;
    await copy(pageUrl);
  }

  async function handlePublish() {
    if (publishStatus === "publishing") return;
    setPublishStatus("publishing");
    try {
      window.localStorage.setItem(
        `crowdup:page-config:${username || "default"}`,
        JSON.stringify(pageConfigPayload),
      );
      if (username) {
        const res = await fetch("/api/editor/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pageConfig: pageConfigPayload }),
        });
        if (!res.ok) throw new Error("Failed to publish");
      }
      setPublishStatus("published");
      setTimeout(() => setPublishStatus("idle"), STUDIO_LIMITS.publishResetMs);
    } catch {
      setPublishStatus("error");
      setTimeout(
        () => setPublishStatus("idle"),
        STUDIO_LIMITS.publishErrorResetMs,
      );
    }
  }

  function renderDesignPanel() {
    switch (designPanel) {
      case "wallpaper":
        return (
          <WallpaperPanel
            state={designState}
            setters={designSetters}
            userPlan={userPlan}
          />
        );
      case "buttons":
        return <ButtonsPanel state={designState} setters={designSetters} />;
      case "text":
        return <TextPanel state={designState} setters={designSetters} />;
      case "colors":
        return <ColorsPanel state={designState} setters={designSetters} />;
      default:
        return (
          <ThemeGalleryPanel state={designState} setters={designSetters} />
        );
    }
  }

  const previewProps = {
    username,
    displayName: headerBio.displayName,
    bio: headerBio.bio,
    avatarUrl: headerBio.avatarUrl,
    avatarTransform: headerBio.avatarTransform,
    headerLayout: previewHeaderLayout ?? headerBio.headerLayout,
    frameShape: headerBio.frameShape,
    headerBannerColor: headerBio.headerBannerColor,
    announcement: previewAnnouncementStyle
      ? { ...announcement, style: previewAnnouncementStyle }
      : announcement,
    showHandle: headerBio.showHandle,
    showHeader: headerBio.showHeader,
    showAvatar: headerBio.showAvatar,
    showDisplayName: headerBio.showDisplayName,
    showBio: headerBio.showBio,
    showDetails: headerBio.showDetails,
    avatarSize: headerBio.avatarSize,
    avatarShape: headerBio.avatarShape,
    avatarBorder: headerBio.avatarBorder,
    avatarBorderWidth: headerBio.avatarBorderWidth,
    titleStyle: headerBio.titleStyle,
    titleLogoUrl: headerBio.titleLogoUrl,
    titleLogoAlt: headerBio.titleLogoAlt,
    showTitleLogo: headerBio.showTitleLogo,
    titleLogoWidth: headerBio.titleLogoWidth,
    titleLogoAlign: headerBio.titleLogoAlign,
    altTitleFont: headerBio.altTitleFont,
    customTitleColor: headerBio.titleColor,
    details: headerBio.details,
    themeId: theme.selectedTheme,
    wallpaperStyle: theme.wallpaperStyle,
    wallpaperImageUrl: theme.wallpaperImageUrl,
    wallpaperVideoUrl: theme.wallpaperVideoUrl,
    wallpaperTransform: theme.wallpaperTransform,
    wallpaperOptions: theme.wallpaperOptions,
    buttonStyle: theme.buttonStyle,
    cornerStyle: cornerStyleFromIdx(theme.cornerIdx),
    cornerIdx: theme.cornerIdx,
    btnShadow: theme.btnShadow,
    btnShadowColor: theme.btnShadowColor,
    blocks: blocksCtrl.blocks,
    socials: blocksCtrl.socials,
    highlightedBlockId: blocksCtrl.hoveredBlockId,
    customBgColor: theme.bgColor,
    customBtnColor: theme.btnColor,
    customBtnTextColor: theme.btnTextColor,
    customPageTextColor: theme.pageTextColor,
    customPageFont: theme.pageFont,
    qrSettings,
    isShareFlipped: shareFlipped,
    onShareFlipChange: setShareFlipped,
  };

  function handleSelectTab(tab: EditorTab) {
    setHistoryTargetTab(null);
    setShareFlipped(tab === "share");
    if (tab !== "blocks") {
      setSelectedBlockId(null);
    }
    router.replace(
      tab === "blocks"
        ? STUDIO_ROUTES.editor
        : `${STUDIO_ROUTES.editor}?tab=${tab}`,
      {
        scroll: false,
      },
    );
  }

  function handleStudioSelectBlock(blockId: string | null) {
    setHistoryTargetTab(null);
    setSelectedBlockId(blockId);
    if (blockId) {
      blocksCtrl.setFilter("all");
      if (activeTab !== "blocks") {
        handleSelectTab("blocks");
      }
      setMobilePane("inspector");
    }
  }

  function handleStudioMoveBlock(blockId: string, dir: -1 | 1) {
    setHistoryTargetTab(null);
    const idx = blocksCtrl.blocks.findIndex((b) => b.id === blockId);
    if (idx !== -1) {
      blocksCtrl.reorderBlock(idx, idx + dir);
    }
  }

  function handleStudioCycleBlockLayout(blockId: string) {
    setHistoryTargetTab(null);
    const order = ["classic", "featured", "youtube", "poster"] as const;
    const block = blocksCtrl.blocks.find((b) => b.id === blockId);
    if (!block) return;
    const current = block.layout ?? "classic";
    const next = order[(order.indexOf(current) + 1) % order.length];
    blocksCtrl.updateBlock(blockId, { layout: next });
  }

  function handleSurpriseMe() {
    setHistoryTargetTab("themes");
    const pool = CURATED_THEME_PRESETS.filter(
      (t) =>
        !(
          theme.selectedTheme === t.themeId &&
          theme.bgColor.toUpperCase() === t.bg.toUpperCase() &&
          theme.btnColor.toUpperCase() === t.btn.toUpperCase()
        ),
    );
    const next =
      pool[Math.floor(Math.random() * pool.length)] ?? CURATED_THEME_PRESETS[0];
    designSetters.setSelectedTheme(next.themeId);
    designSetters.setBgColor(next.bg);
    designSetters.setBtnColor(next.btn);
    designSetters.setBtnTextColor(next.btnText);
    designSetters.setPageTextColor(next.text);
    designSetters.setTitleColor(next.titleColor);
    designSetters.setBtnShadowColor?.(next.btnShadowColor);
    designSetters.setWallpaperStyle(next.wallpaperStyle);
    if (next.wallpaperImageUrl) {
      designSetters.setWallpaperImageUrl?.(next.wallpaperImageUrl);
    }
    if (
      next.gradientEndColor ||
      next.ambientColor1 ||
      next.ambientColor2 ||
      next.patternType
    ) {
      designSetters.setWallpaperOptions?.({
        ...(next.gradientEndColor
          ? { gradientEndColor: next.gradientEndColor }
          : {}),
        ...(next.ambientColor1 ? { ambientColor1: next.ambientColor1 } : {}),
        ...(next.ambientColor2 ? { ambientColor2: next.ambientColor2 } : {}),
        ...(next.patternType ? { patternType: next.patternType } : {}),
      });
    }
    designSetters.setButtonStyle(next.buttonStyle);
    designSetters.setCornerIdx(next.cornerIdx);
    designSetters.setBtnShadow(next.btnShadow);
    designSetters.setPageFont(next.pageFont);
    designSetters.setAltTitleFont(next.altTitleFont);
  }

  function handleRailAddBlock() {
    setHistoryTargetTab(null);
    if (activeTab !== "blocks") {
      handleSelectTab("blocks");
    }
    setMobilePane("inspector");
    blocksCtrl.setShowAddBar(true);
  }

  const resolvedHistoryTab = historyTargetTab ?? activeTab;
  const activeHistory =
    resolvedHistoryTab === "blocks"
      ? blocksCtrl
      : resolvedHistoryTab === "header"
        ? headerBioState
        : resolvedHistoryTab === "themes"
          ? themeState
          : resolvedHistoryTab === "ticker"
            ? announcementState
            : resolvedHistoryTab === "share"
              ? qrState
              : null;

  const isLocalSaving =
    headerBioState.saveStatus === "saving" ||
    themeState.saveStatus === "saving" ||
    announcementState.saveStatus === "saving" ||
    qrState.saveStatus === "saving";

  const statusPill =
    publishStatus === "publishing"
      ? {
          dot: "bg-amber-500 animate-pulse",
          label: STUDIO_COPY.canvas.status.publishing,
        }
      : publishStatus === "error"
        ? { dot: "bg-rose-500", label: STUDIO_COPY.canvas.status.error }
        : publishStatus === "published"
          ? {
              dot: "bg-emerald-500",
              label: STUDIO_COPY.canvas.status.published,
            }
          : isLocalSaving
            ? {
                dot: "bg-amber-500 animate-pulse",
                label: STUDIO_COPY.canvas.status.saving,
              }
            : { dot: "bg-emerald-500", label: STUDIO_COPY.canvas.status.saved };

  return (
    <div className="studio-darkroom h-dvh w-screen flex flex-col bg-[#F3F1EC] dark:bg-[#111113] text-stone-900 dark:text-stone-100 overflow-hidden">
      {/* CLEAN 3-ZONE TOP BAR */}
      <StudioHeader
        activeTab={activeTab}
        publishStatus={publishStatus}
        mobilePane={mobilePane}
        onSelectTab={handleSelectTab}
        onPublish={handlePublish}
        onToggleMobilePane={() =>
          setMobilePane((p) => (p === "canvas" ? "inspector" : "canvas"))
        }
      />

      {/* MAIN STUDIO ATELIER WORKSPACE */}
      <div
        ref={workspaceRef}
        className={`flex-1 min-h-0 flex relative overflow-hidden ${isResizingInspector ? "select-none cursor-col-resize" : ""}`}
      >
        {/* CENTER DRAFTING DESK CANVAS + FLOATING ATELIER DOCKS */}
        <main
          className={`flex-1 min-w-0 relative flex-col items-center justify-center overflow-hidden transition-colors duration-300 ${
            mobilePane === "canvas" ? "flex" : "hidden lg:flex"
          } ${studioDeskDark ? "studio-desk-dark" : "studio-desk-light"}`}
        >
          <StudioToolRail
            isFlipped={shareFlipped}
            canUndo={Boolean(activeHistory?.canUndo)}
            canRedo={Boolean(activeHistory?.canRedo)}
            studioDeskDark={studioDeskDark}
            onAddBlock={handleRailAddBlock}
            onSurpriseMe={handleSurpriseMe}
            onToggleFlip={() => setShareFlipped((f) => !f)}
            onUndo={() => activeHistory?.undo()}
            onRedo={() => activeHistory?.redo()}
            onToggleDeskDark={() => {
              toggleAppTheme();
            }}
          />

          {/* Mobile-only Compact Canvas Action Strip (< sm) */}
          <div className="sm:hidden w-full px-3 pt-3 z-20 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] text-stone-500 dark:text-zinc-400">
              <span
                className={`h-2 w-2 rounded-full shrink-0 ${statusPill.dot}`}
                aria-hidden="true"
              />
              <span>{statusPill.label}</span>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white/95 dark:bg-[#18181B]/95 backdrop-blur-md border border-stone-200/80 dark:border-zinc-800 shadow-xs">
              <button
                type="button"
                onClick={() => activeHistory?.undo()}
                disabled={!activeHistory?.canUndo}
                aria-label={STUDIO_COPY.rail.undo}
                className="p-1.5 rounded-lg text-stone-600 dark:text-zinc-300 disabled:opacity-30 cursor-pointer disabled:cursor-default"
              >
                <Undo2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => activeHistory?.redo()}
                disabled={!activeHistory?.canRedo}
                aria-label={STUDIO_COPY.rail.redo}
                className="p-1.5 rounded-lg text-stone-600 dark:text-zinc-300 disabled:opacity-30 cursor-pointer disabled:cursor-default"
              >
                <Redo2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleSurpriseMe}
                aria-label={STUDIO_COPY.rail.surpriseMe}
                className="p-1.5 rounded-lg text-stone-600 dark:text-zinc-300 hover:text-rose-600 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setShareFlipped((f) => !f)}
                aria-label={STUDIO_COPY.rail.flipQrAria}
                aria-pressed={shareFlipped}
                className={`p-1.5 rounded-lg cursor-pointer ${
                  shareFlipped
                    ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                    : "text-stone-600 dark:text-zinc-300"
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => toggleAppTheme()}
                aria-label={
                  studioDeskDark
                    ? STUDIO_COPY.rail.themeLight
                    : STUDIO_COPY.rail.themeDark
                }
                className="p-1.5 rounded-lg text-stone-600 dark:text-zinc-300 cursor-pointer"
              >
                {studioDeskDark ? (
                  <Sun className="w-3.5 h-3.5" />
                ) : (
                  <Moon className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Top Canvas Status (Left) & Helper Hint (Right) */}
          <div className="absolute top-4 left-5 z-10 hidden sm:flex items-center gap-2 text-xs text-stone-500 dark:text-zinc-400 whitespace-nowrap">
            <span
              className={`h-2 w-2 rounded-full shrink-0 ${statusPill.dot}`}
              aria-hidden="true"
            />
            <span>{statusPill.label}</span>
          </div>

          <div className="absolute top-4 right-5 z-10 hidden md:flex items-center text-xs text-stone-500 dark:text-zinc-400 whitespace-nowrap">
            <span>{STUDIO_COPY.canvas.helperHint}</span>
          </div>

          {/* LIVE INTERACTIVE ARTIFACT STAGE */}
          <div className="flex-1 w-full flex items-center justify-center overflow-hidden p-4 sm:p-6 sm:pl-20 pb-20 sm:pb-24">
            <div
              onPointerDown={handleDevicePointerDown}
              onPointerMove={handleDevicePointerMove}
              onPointerUp={handleDevicePointerEnd}
              onPointerCancel={handleDevicePointerEnd}
              className={`inline-flex max-w-full justify-center origin-center select-none touch-none ${
                isDraggingDevice
                  ? "cursor-grabbing"
                  : "cursor-grab transition-transform duration-200 ease-out"
              }`}
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              }}
            >
              <EditorPhonePreview
                {...previewProps}
                previewMode={device}
                fullscreenDesktop={device === "desktop"}
                studioInteractive
                studioActiveTab={activeTab}
                selectedBlockId={selectedBlockId}
                onStudioSelectTab={(tab) => {
                  setSelectedBlockId(null);
                  handleSelectTab(tab);
                  setMobilePane("inspector");
                }}
                onStudioSelectBlock={handleStudioSelectBlock}
                onStudioMoveBlock={handleStudioMoveBlock}
                onStudioCycleBlockLayout={handleStudioCycleBlockLayout}
              />
            </div>
          </div>

          <StudioBottomBar
            device={device}
            zoom={zoom}
            canResetViewport={canResetViewport}
            onDeviceChange={setDevice}
            onZoomChange={setZoom}
            onResetViewport={handleResetViewport}
            onOpenPreview={() => setPublicPageModalOpen(true)}
          />
        </main>

        {/* RESIZABLE DIVIDER (Device-aware limits on lg+) */}
        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label={STUDIO_COPY.canvas.dividerAria}
          aria-valuemin={STUDIO_LIMITS.minInspectorWidth}
          aria-valuemax={deviceMaxInspector}
          aria-valuenow={effectiveInspectorWidth}
          title={STUDIO_COPY.canvas.dividerTitle}
          onPointerDown={handleDividerPointerDown}
          onPointerMove={handleDividerPointerMove}
          onPointerUp={handleDividerPointerEnd}
          onPointerCancel={handleDividerPointerEnd}
          onKeyDown={handleDividerKeyDown}
          onDoubleClick={() =>
            setInspectorWidth(STUDIO_LIMITS.defaultInspectorWidth)
          }
          className="hidden lg:flex w-2 -ml-1 shrink-0 cursor-col-resize items-center justify-center group z-20 touch-none focus:outline-none"
        >
          <span
            className={`w-[2px] h-full transition-colors ${
              isResizingInspector
                ? "bg-rose-600"
                : "bg-transparent group-hover:bg-rose-500/70 group-focus-visible:bg-rose-500"
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute top-1/2 -translate-y-1/2 flex h-7 w-4 items-center justify-center rounded-full border shadow-xs transition-colors ${
              isResizingInspector
                ? "border-rose-600 bg-rose-600 text-white"
                : "border-stone-200 dark:border-zinc-700 bg-white dark:bg-[#18181B] text-stone-400 dark:text-zinc-500 group-hover:border-rose-500 group-hover:text-rose-600"
            }`}
          >
            <GripVertical className="w-3 h-3" />
          </span>
        </div>

        {/* FLOATING RIGHT ATELIER INSPECTOR PANEL */}
        <aside
          style={
            {
              "--inspector-w": `${effectiveInspectorWidth}px`,
            } as React.CSSProperties
          }
          className={`studio-inspector w-full lg:w-[var(--inspector-w)] shrink-0 bg-white dark:bg-[#17171A] border-l border-stone-200/80 dark:border-zinc-800 flex-col min-h-0 z-20 ${
            mobilePane === "inspector" ? "flex" : "hidden lg:flex"
          }`}
        >
          <div className="flex-1 overflow-y-auto studio-scroll p-5 sm:p-6">
            {activeTab === "blocks" && (
              <BlocksTab
                blocks={blocksCtrl.blocks}
                socials={blocksCtrl.socials}
                filter={blocksCtrl.filter}
                showAddBar={blocksCtrl.showAddBar}
                selectedBlockId={selectedBlockId}
                onSelectBlock={setSelectedBlockId}
                onFilterChange={blocksCtrl.setFilter}
                onOpenAddBar={() => blocksCtrl.setShowAddBar(true)}
                onCloseAddBar={() => blocksCtrl.setShowAddBar(false)}
                onAddBlock={blocksCtrl.handleAddBlock}
                onUpdateBlock={blocksCtrl.updateBlock}
                onDuplicateBlock={blocksCtrl.duplicateBlock}
                onToggle={blocksCtrl.toggleBlock}
                onMove={(index, direction) =>
                  blocksCtrl.reorderBlock(index, index + direction)
                }
                onReorder={blocksCtrl.reorderBlock}
                onRemove={blocksCtrl.removeBlock}
                onHoverBlock={blocksCtrl.setHoveredBlockId}
                onToggleSocial={blocksCtrl.toggleSocial}
                onUpdateSocialUrl={blocksCtrl.updateSocialUrl}
                onReorderSocial={blocksCtrl.reorderSocial}
              />
            )}

            {activeTab === "header" && (
              <HeaderBioTab
                username={username}
                userPlan={userPlan}
                saveStatus={headerBioState.saveStatus}
                displayName={headerBio.displayName}
                bio={headerBio.bio}
                avatarUrl={headerBio.avatarUrl}
                avatarTransform={headerBio.avatarTransform}
                headerLayout={headerBio.headerLayout}
                previewHeaderLayout={previewHeaderLayout}
                frameShape={headerBio.frameShape}
                headerBannerColor={headerBio.headerBannerColor}
                showHandle={headerBio.showHandle}
                showHeader={headerBio.showHeader}
                showAvatar={headerBio.showAvatar}
                showDisplayName={headerBio.showDisplayName}
                showBio={headerBio.showBio}
                showDetails={headerBio.showDetails}
                avatarSize={headerBio.avatarSize}
                avatarShape={headerBio.avatarShape}
                avatarBorder={headerBio.avatarBorder}
                avatarBorderWidth={headerBio.avatarBorderWidth}
                titleStyle={headerBio.titleStyle}
                titleLogoUrl={headerBio.titleLogoUrl}
                titleLogoAlt={headerBio.titleLogoAlt}
                showTitleLogo={headerBio.showTitleLogo}
                titleLogoWidth={headerBio.titleLogoWidth}
                titleLogoAlign={headerBio.titleLogoAlign}
                altTitleFont={headerBio.altTitleFont}
                titleColor={headerBio.titleColor}
                details={headerBio.details}
                canUndo={headerBioState.canUndo}
                canRedo={headerBioState.canRedo}
                onUndo={headerBioState.undo}
                onRedo={headerBioState.redo}
                onResetAppearance={handleResetAppearance}
                onResetAvatarStyling={handleResetAvatarStyling}
                onDisplayNameChange={(v) =>
                  headerBioState.update((p) => ({ ...p, displayName: v }))
                }
                onBioChange={(v) =>
                  headerBioState.update((p) => ({ ...p, bio: v }))
                }
                onAvatarChange={(url, nextTransform) =>
                  headerBioState.update((p) => ({
                    ...p,
                    avatarUrl: url,
                    avatarTransform:
                      nextTransform ??
                      (!url ? DEFAULT_AVATAR_TRANSFORM : p.avatarTransform),
                  }))
                }
                onHeaderLayoutChange={(layout) =>
                  headerBioState.update((p) => ({ ...p, headerLayout: layout }))
                }
                onPreviewHeaderLayoutChange={setPreviewHeaderLayout}
                onFrameShapeChange={(shape) =>
                  headerBioState.update((p) => ({ ...p, frameShape: shape }))
                }
                onHeaderBannerColorChange={(color) =>
                  headerBioState.update((p) => ({
                    ...p,
                    headerBannerColor: color,
                  }))
                }
                onShowHandleChange={(show) =>
                  headerBioState.update((p) => ({ ...p, showHandle: show }))
                }
                onShowHeaderChange={(show) =>
                  headerBioState.update((p) => ({ ...p, showHeader: show }))
                }
                onShowAvatarChange={(show) =>
                  headerBioState.update((p) => ({ ...p, showAvatar: show }))
                }
                onShowDisplayNameChange={(show) =>
                  headerBioState.update((p) => ({
                    ...p,
                    showDisplayName: show,
                  }))
                }
                onShowBioChange={(show) =>
                  headerBioState.update((p) => ({ ...p, showBio: show }))
                }
                onShowDetailsChange={(show) =>
                  headerBioState.update((p) => ({ ...p, showDetails: show }))
                }
                onAvatarSizeChange={(size) =>
                  headerBioState.update((p) => ({ ...p, avatarSize: size }))
                }
                onAvatarShapeChange={(shape) =>
                  headerBioState.update((p) => ({ ...p, avatarShape: shape }))
                }
                onAvatarBorderChange={(border) =>
                  headerBioState.update((p) => ({ ...p, avatarBorder: border }))
                }
                onAvatarBorderWidthChange={(width) =>
                  headerBioState.update((p) => ({
                    ...p,
                    avatarBorderWidth: width,
                  }))
                }
                onTitleStyleChange={(style) =>
                  headerBioState.update((p) => ({ ...p, titleStyle: style }))
                }
                onTitleLogoChange={(url) =>
                  headerBioState.update((p) => ({ ...p, titleLogoUrl: url }))
                }
                onTitleLogoAltChange={(alt) =>
                  headerBioState.update((p) => ({ ...p, titleLogoAlt: alt }))
                }
                onShowTitleLogoChange={(show) =>
                  headerBioState.update((p) => ({ ...p, showTitleLogo: show }))
                }
                onTitleLogoWidthChange={(width) =>
                  headerBioState.update((p) => ({
                    ...p,
                    titleLogoWidth: width,
                  }))
                }
                onTitleLogoAlignChange={(align) =>
                  headerBioState.update((p) => ({
                    ...p,
                    titleLogoAlign: align,
                  }))
                }
                onAltTitleFontChange={(v) =>
                  headerBioState.update((p) => ({ ...p, altTitleFont: v }))
                }
                onTitleColorChange={(c) =>
                  headerBioState.update((p) => ({ ...p, titleColor: c }))
                }
                onDetailsChange={(patch) =>
                  headerBioState.update((p) => ({
                    ...p,
                    details: { ...p.details, ...patch },
                  }))
                }
              />
            )}

            {activeTab === "themes" && (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
                      {STUDIO_COPY.inspector.appearanceTitle}
                    </h2>
                    <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
                      {STUDIO_COPY.inspector.appearanceSubtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetTheme}
                    className="text-xs font-medium text-stone-500 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer whitespace-nowrap"
                  >
                    {STUDIO_COPY.inspector.reset}
                  </button>
                </div>

                {/* Sub-Section Segmented Strip */}
                <div className="grid grid-cols-5 gap-1 p-1 rounded-xl bg-stone-100 dark:bg-zinc-900">
                  {STUDIO_DESIGN_SUBTABS.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => designSetters.setDesignPanel(sub.id)}
                      className={`py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        designPanel === sub.id
                          ? "bg-white dark:bg-zinc-800 text-stone-900 dark:text-white shadow-xs"
                          : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                <div className="min-w-0">{renderDesignPanel()}</div>
              </div>
            )}

            {activeTab === "ticker" && (
              <DropTickerTab
                userPlan={userPlan}
                settings={announcement}
                previewStyle={previewAnnouncementStyle}
                saveStatus={announcementState.saveStatus}
                canUndo={announcementState.canUndo}
                canRedo={announcementState.canRedo}
                onUndo={announcementState.undo}
                onRedo={announcementState.redo}
                onReset={() =>
                  announcementState.update(() => DEFAULT_ANNOUNCEMENT_SETTINGS)
                }
                onPreviewStyleChange={setPreviewAnnouncementStyle}
                onChange={(patch) =>
                  announcementState.update((p) => ({ ...p, ...patch }))
                }
              />
            )}

            {activeTab === "share" && (
              <ShareTab
                pageUrl={pageUrl}
                username={username}
                displayName={headerBio.displayName}
                copied={copied}
                onCopy={handleCopy}
                qrSettings={qrSettings}
                onChange={(patch) =>
                  qrState.update((p) => ({ ...p, ...patch }))
                }
                onReset={() => qrState.update(() => DEFAULT_QR_SETTINGS)}
                saveStatus={qrState.saveStatus}
                canUndo={qrState.canUndo}
                canRedo={qrState.canRedo}
                onUndo={qrState.undo}
                onRedo={qrState.redo}
              />
            )}
          </div>
        </aside>
      </div>

      {/* Publish Confirmation Toast */}
      {publishStatus === "published" && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-[#161514] dark:bg-white text-white dark:text-[#161514] shadow-xl flex items-center gap-2.5 text-xs font-medium">
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>
            {STUDIO_COPY.canvas.publishedToastPrefix}
            {username || "yourname"}
          </span>
        </div>
      )}

      {/* Full-Screen Presentation Preview Modal */}
      <StudioPreviewModal
        open={publicPageModalOpen}
        pageUrl={pageUrl}
        initialDevice={device}
        previewProps={previewProps}
        onClose={() => setPublicPageModalOpen(false)}
      />
    </div>
  );
}
