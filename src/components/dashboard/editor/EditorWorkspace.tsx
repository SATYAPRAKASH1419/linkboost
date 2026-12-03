'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';

import type { SavedPageConfig } from '@/lib/publicPageConfig';
import { EditorPreviewStage } from './EditorPreviewStage';
import { EditorActionButtons } from './EditorActionButtons';
import { useHistoryLocalStorage, usePageConfigSync } from './hooks/useEditorPersistence';
import { useEditorBlocks } from './hooks/useEditorBlocks';
import { useEditorTheme } from './hooks/useEditorTheme';
import { BlocksTab } from './tabs/BlocksTab';
import { HeaderBioTab } from './tabs/HeaderBioTab';
import { DropTickerTab } from './tabs/DropTickerTab';
import { ShareTab } from './tabs/ShareTab';
import { RootDesignPanel } from './panels/RootDesignPanel';
import { ThemeStudioHeader } from './panels/ThemeStudioHeader';
import { ThemeGalleryPanel } from './panels/ThemeGalleryPanel';
import { WallpaperPanel } from './panels/WallpaperPanel';
import { ButtonsPanel } from './panels/ButtonsPanel';
import { TextPanel } from './panels/TextPanel';
import { ColorsPanel } from './panels/ColorsPanel';

import {
  DEFAULT_AVATAR_TRANSFORM,
  DEFAULT_ADDITIONAL_DETAILS,
  DEFAULT_ANNOUNCEMENT_SETTINGS,
  DEFAULT_QR_SETTINGS,
  DEFAULT_WALLPAPER_OPTIONS,
  DEFAULT_WALLPAPER_TRANSFORM,
  createDefaultHeaderBioSettings,
  type AnnouncementSettings,
  type AnnouncementStyle,
  type EditorTab,
  type HeaderBioSettings,
  type HeaderLayout,
  type QrCodeSettings,
  type UserPlan,
  type CornerIdx,
  type CornerStyle,
} from './types';

function cornerStyleFromIdx(idx: CornerIdx): CornerStyle {
  return idx >= 3 ? 'pill' : 'rounded';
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
  userPlan = 'free',
}: EditorWorkspaceProps) {
  const searchParams = useSearchParams();

  const rawTab = searchParams.get('tab');
  const activeTab: EditorTab =
    rawTab === 'header' || rawTab === 'themes' || rawTab === 'ticker' || rawTab === 'announcement' || rawTab === 'share'
      ? rawTab === 'announcement'
        ? 'ticker'
        : rawTab
      : 'blocks';

  // ── Profile & Header ─────────────────────────────────────────────────────
  const initialHeaderBio = useMemo(() => {
    const defaults = createDefaultHeaderBioSettings(initialDisplayName, initialBio);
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
    `linkboost:header-bio:${username || 'default'}`,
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
      avatarSize: 'md',
      avatarShape: 'circle',
      avatarBorder: 'none',
      avatarBorderWidth: 2,
    }));
  }

  // ── Announcement & QR ────────────────────────────────────────────────────
  const initialAnnouncement = useMemo(
    () => ({ ...DEFAULT_ANNOUNCEMENT_SETTINGS, ...(initialPageConfig?.announcement ?? {}) }),
    [initialPageConfig],
  );
  const announcementState = useHistoryLocalStorage<AnnouncementSettings>(
    `linkboost:announcement:${username || 'default'}`,
    initialAnnouncement,
    undefined,
    Boolean(initialPageConfig?.announcement),
  );
  const announcement = announcementState.value;

  const initialQrSettings = useMemo(
    () => ({ ...DEFAULT_QR_SETTINGS, ...(initialPageConfig?.qrSettings ?? {}) }),
    [initialPageConfig],
  );
  const qrState = useHistoryLocalStorage<QrCodeSettings>(
    `linkboost:qr:${username || 'default'}`,
    initialQrSettings,
    undefined,
    Boolean(initialPageConfig?.qrSettings),
  );
  const qrSettings = qrState.value;

  // ── UI & Preview state ───────────────────────────────────────────────────
  const [shareFlipped, setShareFlipped] = useState(activeTab === 'share');
  const [lastSyncedTab, setLastSyncedTab] = useState(activeTab);
  if (lastSyncedTab !== activeTab) {
    setLastSyncedTab(activeTab);
    setShareFlipped(activeTab === 'share');
  }

  const [publicPageModalOpen, setPublicPageModalOpen] = useState(false);
  const [previewHeaderLayout, setPreviewHeaderLayout] = useState<HeaderLayout | null>(null);
  const [previewAnnouncementStyle, setPreviewAnnouncementStyle] = useState<AnnouncementStyle | null>(null);
  const [copied, setCopied] = useState(false);
  const [publishStatus, setPublishStatus] = useState<'idle' | 'publishing' | 'published' | 'error'>('idle');

  // ── Blocks & Theme hooks ─────────────────────────────────────────────────
  const blocksCtrl = useEditorBlocks(initialPageConfig?.blocks, initialPageConfig?.socials);
  const { designPanel, themeState, designState, designSetters, handleResetTheme } = useEditorTheme(
    username,
    initialPageConfig,
    headerBio,
    headerBioState.update,
  );
  const theme = themeState.value;

  // ── Full page config persistence ─────────────────────────────────────────
  const pageConfigPayload: SavedPageConfig = useMemo(
    () => ({
      headerBio,
      announcement,
      blocks: blocksCtrl.blocks,
      socials: blocksCtrl.socials,
      ...theme,
      qrSettings,
    }),
    [headerBio, announcement, blocksCtrl.blocks, blocksCtrl.socials, theme, qrSettings],
  );

  usePageConfigSync(username, pageConfigPayload, initialPageConfig, (parsed) => {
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
  });

  // ── Derived URL & Actions ────────────────────────────────────────────────
  const origin = useSyncExternalStore(() => () => {}, () => window.location.origin, () => '');
  const baseUrl = origin || process.env.NEXT_PUBLIC_SITE_URL || 'https://linkboost.bio';
  const pageUrl = username ? `${baseUrl}/${username}` : baseUrl;

  async function handleCopy() {
    if (!username) return;
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  async function handlePublish() {
    if (publishStatus === 'publishing') return;
    setPublishStatus('publishing');
    try {
      window.localStorage.setItem(
        `linkboost:page-config:${username || 'default'}`,
        JSON.stringify(pageConfigPayload),
      );
      if (username) {
        const res = await fetch('/api/editor/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pageConfig: pageConfigPayload }),
        });
        if (!res.ok) throw new Error('Failed to publish');
      }
      setPublishStatus('published');
      setTimeout(() => setPublishStatus('idle'), 2500);
    } catch {
      setPublishStatus('error');
      setTimeout(() => setPublishStatus('idle'), 3000);
    }
  }

  function renderDesignPanel() {
    switch (designPanel) {
      case 'wallpaper': return <WallpaperPanel state={designState} setters={designSetters} userPlan={userPlan} />;
      case 'buttons': return <ButtonsPanel state={designState} setters={designSetters} />;
      case 'text': return <TextPanel state={designState} setters={designSetters} />;
      case 'colors': return <ColorsPanel state={designState} setters={designSetters} />;
      default: return <ThemeGalleryPanel state={designState} setters={designSetters} />;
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

  const actionButtons = (
    <EditorActionButtons
      publishStatus={publishStatus}
      onOpenPreview={() => setPublicPageModalOpen(true)}
      onPublish={handlePublish}
    />
  );

  return (
    <div className="space-y-4 lg:space-y-0 lg:h-[calc(100dvh-82px)] lg:overflow-hidden">
      <div className="lg:hidden flex justify-end border-b border-border-subtle pb-3">
        {actionButtons}
      </div>

      <div className="grid items-start gap-8 lg:h-full lg:items-stretch lg:grid-cols-[1fr_340px]">
        <section className="min-w-0 py-1 lg:h-full lg:overflow-y-auto lg:pr-3">
          {activeTab === 'blocks' && (
            <BlocksTab
              blocks={blocksCtrl.blocks}
              socials={blocksCtrl.socials}
              filter={blocksCtrl.filter}
              showAddBar={blocksCtrl.showAddBar}
              onFilterChange={blocksCtrl.setFilter}
              onOpenAddBar={() => blocksCtrl.setShowAddBar(true)}
              onCloseAddBar={() => blocksCtrl.setShowAddBar(false)}
              onAddBlock={blocksCtrl.handleAddBlock}
              onUpdateBlock={blocksCtrl.updateBlock}
              onDuplicateBlock={blocksCtrl.duplicateBlock}
              onToggle={blocksCtrl.toggleBlock}
              onMove={(index, direction) => blocksCtrl.reorderBlock(index, index + direction)}
              onReorder={blocksCtrl.reorderBlock}
              onRemove={blocksCtrl.removeBlock}
              onHoverBlock={blocksCtrl.setHoveredBlockId}
              onToggleSocial={blocksCtrl.toggleSocial}
              onUpdateSocialUrl={blocksCtrl.updateSocialUrl}
            />
          )}

          {activeTab === 'header' && (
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
              onDisplayNameChange={(v) => headerBioState.update((p) => ({ ...p, displayName: v }))}
              onBioChange={(v) => headerBioState.update((p) => ({ ...p, bio: v }))}
              onAvatarChange={(url, nextTransform) =>
                headerBioState.update((p) => ({
                  ...p,
                  avatarUrl: url,
                  avatarTransform: nextTransform ?? (!url ? DEFAULT_AVATAR_TRANSFORM : p.avatarTransform),
                }))
              }
              onHeaderLayoutChange={(layout) => headerBioState.update((p) => ({ ...p, headerLayout: layout }))}
              onPreviewHeaderLayoutChange={setPreviewHeaderLayout}
              onFrameShapeChange={(shape) => headerBioState.update((p) => ({ ...p, frameShape: shape }))}
              onHeaderBannerColorChange={(color) => headerBioState.update((p) => ({ ...p, headerBannerColor: color }))}
              onShowHandleChange={(show) => headerBioState.update((p) => ({ ...p, showHandle: show }))}
              onShowHeaderChange={(show) => headerBioState.update((p) => ({ ...p, showHeader: show }))}
              onShowAvatarChange={(show) => headerBioState.update((p) => ({ ...p, showAvatar: show }))}
              onShowDisplayNameChange={(show) => headerBioState.update((p) => ({ ...p, showDisplayName: show }))}
              onShowBioChange={(show) => headerBioState.update((p) => ({ ...p, showBio: show }))}
              onShowDetailsChange={(show) => headerBioState.update((p) => ({ ...p, showDetails: show }))}
              onAvatarSizeChange={(size) => headerBioState.update((p) => ({ ...p, avatarSize: size }))}
              onAvatarShapeChange={(shape) => headerBioState.update((p) => ({ ...p, avatarShape: shape }))}
              onAvatarBorderChange={(border) => headerBioState.update((p) => ({ ...p, avatarBorder: border }))}
              onAvatarBorderWidthChange={(width) => headerBioState.update((p) => ({ ...p, avatarBorderWidth: width }))}
              onTitleStyleChange={(style) => headerBioState.update((p) => ({ ...p, titleStyle: style }))}
              onTitleLogoChange={(url) => headerBioState.update((p) => ({ ...p, titleLogoUrl: url }))}
              onTitleLogoAltChange={(alt) => headerBioState.update((p) => ({ ...p, titleLogoAlt: alt }))}
              onShowTitleLogoChange={(show) => headerBioState.update((p) => ({ ...p, showTitleLogo: show }))}
              onTitleLogoWidthChange={(width) => headerBioState.update((p) => ({ ...p, titleLogoWidth: width }))}
              onTitleLogoAlignChange={(align) => headerBioState.update((p) => ({ ...p, titleLogoAlign: align }))}
              onAltTitleFontChange={(v) => headerBioState.update((p) => ({ ...p, altTitleFont: v }))}
              onTitleColorChange={(c) => headerBioState.update((p) => ({ ...p, titleColor: c }))}
              onDetailsChange={(patch) =>
                headerBioState.update((p) => ({ ...p, details: { ...p.details, ...patch } }))
              }
            />
          )}

          {activeTab === 'themes' && (
            <div className="space-y-6">
              <ThemeStudioHeader
                saveStatus={themeState.saveStatus}
                canUndo={themeState.canUndo}
                canRedo={themeState.canRedo}
                onUndo={themeState.undo}
                onRedo={themeState.redo}
                onReset={handleResetTheme}
              />
              <div className="grid gap-5 xl:grid-cols-[188px_1fr] items-start">
                <aside className="min-w-0 xl:border-r xl:border-border-subtle xl:pr-4 border-b xl:border-b-0 border-border-subtle pb-3 xl:pb-0">
                  <p className="hidden xl:block px-2.5 pb-2.5 text-[11px] font-semibold uppercase tracking-widest text-text-subtle">
                    Customize
                  </p>
                  <RootDesignPanel
                    activePanel={designPanel}
                    state={designState}
                    setters={designSetters}
                  />
                </aside>
                <div className="min-w-0">{renderDesignPanel()}</div>
              </div>
            </div>
          )}

          {activeTab === 'ticker' && (
            <DropTickerTab
              userPlan={userPlan}
              settings={announcement}
              previewStyle={previewAnnouncementStyle}
              saveStatus={announcementState.saveStatus}
              canUndo={announcementState.canUndo}
              canRedo={announcementState.canRedo}
              onUndo={announcementState.undo}
              onRedo={announcementState.redo}
              onReset={() => announcementState.update(() => DEFAULT_ANNOUNCEMENT_SETTINGS)}
              onPreviewStyleChange={setPreviewAnnouncementStyle}
              onChange={(patch) => announcementState.update((p) => ({ ...p, ...patch }))}
            />
          )}

          {activeTab === 'share' && (
            <ShareTab
              pageUrl={pageUrl}
              username={username}
              displayName={headerBio.displayName}
              copied={copied}
              onCopy={handleCopy}
              qrSettings={qrSettings}
              onChange={(patch) => qrState.update((p) => ({ ...p, ...patch }))}
              onReset={() => qrState.update(() => DEFAULT_QR_SETTINGS)}
              saveStatus={qrState.saveStatus}
              canUndo={qrState.canUndo}
              canRedo={qrState.canRedo}
              onUndo={qrState.undo}
              onRedo={qrState.redo}
            />
          )}
        </section>

        <EditorPreviewStage
          pageUrl={pageUrl}
          topActions={actionButtons}
          publicPageModalOpen={publicPageModalOpen}
          onPublicPageModalOpenChange={setPublicPageModalOpen}
          previewProps={previewProps}
        />
      </div>
    </div>
  );
}
