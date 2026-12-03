'use client';

import { useRef, useState } from 'react';
import { AvatarEditorModal } from '../ui/AvatarEditorModal';
import { AiBioModal } from '../ui/AiBioModal';
import { BioExamplesModal } from '../ui/BioExamplesModal';
import type {
  AdditionalProfileDetails,
  AvatarBorder,
  AvatarShape,
  AvatarSize,
  AvatarTransform,
  FrameShape,
  HeaderLayout,
  LogoAlignment,
  TitleStyle,
  UserPlan,
} from '../types';
import {
  PRO_LAYOUTS,
  REQUIRES_PHOTO,
  STANDARD_LAYOUTS,
} from './header-bio/headerBioConstants';
import {
  HeaderBioOverview,
  type EssentialChecklistItem,
  type QualitySuggestion,
} from './header-bio/HeaderBioOverview';
import { ProfileIdentitySection } from './header-bio/ProfileIdentitySection';
import { AdditionalDetailsSection } from './header-bio/AdditionalDetailsSection';
import { HeaderDesignSection } from './header-bio/HeaderDesignSection';
import { TitleDisplaySection } from './header-bio/TitleDisplaySection';
import { AdvancedVisibilitySection } from './header-bio/AdvancedVisibilitySection';

interface HeaderBioTabProps {
  username: string;
  userPlan: UserPlan;
  saveStatus: 'saved' | 'saving';
  displayName: string;
  bio: string;
  avatarUrl: string | null;
  avatarTransform: AvatarTransform;
  headerLayout: HeaderLayout;
  previewHeaderLayout?: HeaderLayout | null;
  frameShape: FrameShape;
  headerBannerColor: string;
  showHandle: boolean;
  showHeader: boolean;
  showAvatar: boolean;
  showDisplayName: boolean;
  showBio: boolean;
  showDetails: boolean;
  avatarSize: AvatarSize;
  avatarShape: AvatarShape;
  avatarBorder: AvatarBorder;
  avatarBorderWidth: number;
  titleStyle: TitleStyle;
  titleLogoUrl: string | null;
  titleLogoAlt: string;
  showTitleLogo: boolean;
  titleLogoWidth: number;
  titleLogoAlign: LogoAlignment;
  altTitleFont: boolean;
  titleColor: string;
  details: AdditionalProfileDetails;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onResetAppearance: () => void;
  onResetAvatarStyling: () => void;
  onDisplayNameChange: (v: string) => void;
  onBioChange: (v: string) => void;
  onAvatarChange: (url: string | null, transform?: AvatarTransform) => void;
  onHeaderLayoutChange: (layout: HeaderLayout) => void;
  onPreviewHeaderLayoutChange?: (layout: HeaderLayout | null) => void;
  onFrameShapeChange: (shape: FrameShape) => void;
  onHeaderBannerColorChange: (color: string) => void;
  onShowHandleChange: (show: boolean) => void;
  onShowHeaderChange: (show: boolean) => void;
  onShowAvatarChange: (show: boolean) => void;
  onShowDisplayNameChange: (show: boolean) => void;
  onShowBioChange: (show: boolean) => void;
  onShowDetailsChange: (show: boolean) => void;
  onAvatarSizeChange: (size: AvatarSize) => void;
  onAvatarShapeChange: (shape: AvatarShape) => void;
  onAvatarBorderChange: (border: AvatarBorder) => void;
  onAvatarBorderWidthChange: (width: number) => void;
  onTitleStyleChange: (style: TitleStyle) => void;
  onTitleLogoChange: (url: string | null) => void;
  onTitleLogoAltChange: (alt: string) => void;
  onShowTitleLogoChange: (show: boolean) => void;
  onTitleLogoWidthChange: (width: number) => void;
  onTitleLogoAlignChange: (align: LogoAlignment) => void;
  onAltTitleFontChange: (v: boolean) => void;
  onTitleColorChange: (c: string) => void;
  onDetailsChange: (patch: Partial<AdditionalProfileDetails>) => void;
}

export function HeaderBioTab(props: HeaderBioTabProps) {
  const {
    username,
    userPlan,
    saveStatus,
    displayName,
    bio,
    avatarUrl,
    avatarTransform,
    headerLayout,
    previewHeaderLayout = null,
    frameShape,
    headerBannerColor,
    showHandle,
    showHeader,
    showAvatar,
    showDisplayName,
    showBio,
    showDetails,
    avatarSize,
    avatarShape,
    avatarBorder,
    avatarBorderWidth,
    titleStyle,
    titleLogoUrl,
    titleLogoAlt,
    showTitleLogo,
    titleLogoWidth,
    titleLogoAlign,
    altTitleFont,
    titleColor,
    details,
    canUndo,
    canRedo,
    onUndo,
    onRedo,
    onResetAppearance,
    onResetAvatarStyling,
    onDisplayNameChange,
    onBioChange,
    onAvatarChange,
    onHeaderLayoutChange,
    onPreviewHeaderLayoutChange,
    onFrameShapeChange,
    onHeaderBannerColorChange,
    onShowHandleChange,
    onShowHeaderChange,
    onShowAvatarChange,
    onShowDisplayNameChange,
    onShowBioChange,
    onShowDetailsChange,
    onAvatarSizeChange,
    onAvatarShapeChange,
    onAvatarBorderChange,
    onAvatarBorderWidthChange,
    onTitleStyleChange,
    onTitleLogoChange,
    onTitleLogoAltChange,
    onShowTitleLogoChange,
    onTitleLogoWidthChange,
    onTitleLogoAlignChange,
    onAltTitleFontChange,
    onTitleColorChange,
    onDetailsChange,
  } = props;

  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [examplesModalOpen, setExamplesModalOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [pendingLayout, setPendingLayout] = useState<HeaderLayout | null>(null);
  const [dismissedSuggestions, setDismissedSuggestions] = useState<string[]>([]);

  const displayNameRef = useRef<HTMLInputElement>(null);
  const bioRef = useRef<HTMLTextAreaElement>(null);
  const headerDesignRef = useRef<HTMLDivElement>(null);
  const detailsSectionRef = useRef<HTMLDivElement>(null);

  const initial = (displayName.trim().replace(/^@/, '')[0] || 'C').toUpperCase();
  const isProUser = userPlan === 'pro';
  const allLayouts = [...STANDARD_LAYOUTS, ...PRO_LAYOUTS];
  const pendingLayoutLabel = pendingLayout
    ? allLayouts.find((l) => l.id === pendingLayout)?.label ?? null
    : null;

  const essentialChecklist: EssentialChecklistItem[] = [
    { id: 'avatar', label: 'Profile photo', done: Boolean(avatarUrl) },
    { id: 'name', label: 'Display name', done: displayName.trim().length > 0 },
    { id: 'bio', label: 'Bio', done: bio.trim().length > 0 },
    { id: 'header', label: 'Header style', done: Boolean(headerLayout) },
  ];

  const suggestions: QualitySuggestion[] = [];
  if (!avatarUrl) {
    suggestions.push({
      id: 'add-photo',
      text: 'Adding a profile photo makes your page easier to recognize.',
      actionLabel: 'Add photo',
      actionId: 'avatar',
    });
  }
  if (bio.trim().length > 0 && bio.trim().length < 25) {
    suggestions.push({
      id: 'expand-bio',
      text: 'Your bio is quite short — share what visitors can expect from your links.',
      actionLabel: 'Edit bio',
      actionId: 'bio',
    });
  }
  if (!details.category.trim() && !details.designation.trim()) {
    suggestions.push({
      id: 'add-profession',
      text: 'Consider adding your profession or role to give visitors quick context.',
      actionLabel: 'Add details',
      actionId: 'details',
    });
  }
  if (
    displayName.trim().length > 22 &&
    (headerLayout === 'minimal' || headerLayout === 'floating_dock' || headerLayout === 'prism_glass')
  ) {
    suggestions.push({
      id: 'long-name-overflow',
      text: 'Long display names may wrap or truncate in compact mobile header layouts.',
    });
  }
  if (titleStyle === 'logo' && titleLogoUrl && titleLogoWidth > 155) {
    suggestions.push({
      id: 'wide-logo',
      text: 'Your logo width may feel large on narrow mobile screens (120–145 px works best).',
    });
  }

  const visibleSuggestions = suggestions.filter((s) => !dismissedSuggestions.includes(s.id));

  function handleChecklistClick(id: EssentialChecklistItem['id']) {
    if (id === 'avatar') setPhotoModalOpen(true);
    else if (id === 'name') displayNameRef.current?.focus();
    else if (id === 'bio') bioRef.current?.focus();
    else if (id === 'header') {
      headerDesignRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function handleSuggestionAction(actionId?: QualitySuggestion['actionId']) {
    if (actionId === 'avatar') setPhotoModalOpen(true);
    if (actionId === 'bio') bioRef.current?.focus();
    if (actionId === 'details') {
      setDetailsOpen(true);
      setTimeout(() => {
        detailsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    }
  }

  function handleSelectLayout(id: HeaderLayout) {
    const isProLayout = PRO_LAYOUTS.some((l) => l.id === id);
    if (REQUIRES_PHOTO[id] && !avatarUrl) {
      setPendingLayout(id);
      setPhotoModalOpen(true);
      return;
    }
    if (isProLayout && !isProUser) {
      onPreviewHeaderLayoutChange?.(id);
      return;
    }
    onPreviewHeaderLayoutChange?.(null);
    onHeaderLayoutChange(id);
  }

  return (
    <div className="space-y-6">
      <HeaderBioOverview
        saveStatus={saveStatus}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={onUndo}
        onRedo={onRedo}
        essentialChecklist={essentialChecklist}
        onChecklistClick={handleChecklistClick}
        suggestions={visibleSuggestions}
        onSuggestionAction={handleSuggestionAction}
        onDismissSuggestion={(id) => setDismissedSuggestions((prev) => [...prev, id])}
      />

      <ProfileIdentitySection
        username={username}
        initial={initial}
        displayName={displayName}
        bio={bio}
        avatarUrl={avatarUrl}
        avatarTransform={avatarTransform}
        avatarShape={avatarShape}
        headerLayout={headerLayout}
        showHandle={showHandle}
        displayNameRef={displayNameRef}
        bioRef={bioRef}
        onDisplayNameChange={onDisplayNameChange}
        onBioChange={onBioChange}
        onShowHandleChange={onShowHandleChange}
        onOpenPhotoModal={() => setPhotoModalOpen(true)}
        onOpenAiModal={() => setAiModalOpen(true)}
        onOpenExamplesModal={() => setExamplesModalOpen(true)}
      />

      <AdditionalDetailsSection
        details={details}
        open={detailsOpen}
        onToggleOpen={() => setDetailsOpen((o) => !o)}
        sectionRef={detailsSectionRef}
        onDetailsChange={onDetailsChange}
      />

      <HeaderDesignSection
        sectionRef={headerDesignRef}
        headerLayout={headerLayout}
        previewHeaderLayout={previewHeaderLayout}
        frameShape={frameShape}
        headerBannerColor={headerBannerColor}
        avatarSize={avatarSize}
        avatarShape={avatarShape}
        avatarBorder={avatarBorder}
        avatarBorderWidth={avatarBorderWidth}
        isProUser={isProUser}
        onSelectLayout={handleSelectLayout}
        onPreviewHeaderLayoutChange={onPreviewHeaderLayoutChange}
        onFrameShapeChange={onFrameShapeChange}
        onHeaderBannerColorChange={onHeaderBannerColorChange}
        onResetAvatarStyling={onResetAvatarStyling}
        onAvatarSizeChange={onAvatarSizeChange}
        onAvatarShapeChange={onAvatarShapeChange}
        onAvatarBorderChange={onAvatarBorderChange}
        onAvatarBorderWidthChange={onAvatarBorderWidthChange}
      />

      <TitleDisplaySection
        displayName={displayName}
        titleStyle={titleStyle}
        titleLogoUrl={titleLogoUrl}
        titleLogoAlt={titleLogoAlt}
        showTitleLogo={showTitleLogo}
        titleLogoWidth={titleLogoWidth}
        titleLogoAlign={titleLogoAlign}
        altTitleFont={altTitleFont}
        titleColor={titleColor}
        onTitleStyleChange={onTitleStyleChange}
        onTitleLogoChange={onTitleLogoChange}
        onTitleLogoAltChange={onTitleLogoAltChange}
        onShowTitleLogoChange={onShowTitleLogoChange}
        onTitleLogoWidthChange={onTitleLogoWidthChange}
        onTitleLogoAlignChange={onTitleLogoAlignChange}
        onAltTitleFontChange={onAltTitleFontChange}
        onTitleColorChange={onTitleColorChange}
      />

      <AdvancedVisibilitySection
        showHeader={showHeader}
        showAvatar={showAvatar}
        showDisplayName={showDisplayName}
        showBio={showBio}
        showDetails={showDetails}
        onShowHeaderChange={onShowHeaderChange}
        onShowAvatarChange={onShowAvatarChange}
        onShowDisplayNameChange={onShowDisplayNameChange}
        onShowBioChange={onShowBioChange}
        onShowDetailsChange={onShowDetailsChange}
        onResetAppearance={onResetAppearance}
      />

      {photoModalOpen && (
        <AvatarEditorModal
          avatarUrl={avatarUrl}
          transform={avatarTransform}
          initialLetter={initial}
          promptReason={pendingLayoutLabel}
          onClose={() => {
            setPhotoModalOpen(false);
            setPendingLayout(null);
          }}
          onSave={(nextUrl, nextTransform) => {
            onAvatarChange(nextUrl, nextTransform);
            if (nextUrl && pendingLayout) {
              const isProLayout = PRO_LAYOUTS.some((l) => l.id === pendingLayout);
              if (isProLayout && !isProUser) {
                onPreviewHeaderLayoutChange?.(pendingLayout);
              } else {
                onPreviewHeaderLayoutChange?.(null);
                onHeaderLayoutChange(pendingLayout);
              }
            }
            setPendingLayout(null);
          }}
        />
      )}

      {aiModalOpen && (
        <AiBioModal
          displayName={displayName}
          currentBio={bio}
          initialDesignation={details.designation || details.category}
          maxLength={160}
          onClose={() => setAiModalOpen(false)}
          onApply={(nextBio) => onBioChange(nextBio)}
          onOpenExamples={() => setExamplesModalOpen(true)}
        />
      )}

      {examplesModalOpen && (
        <BioExamplesModal
          onClose={() => setExamplesModalOpen(false)}
          onSelect={(example) => onBioChange(example)}
        />
      )}
    </div>
  );
}
