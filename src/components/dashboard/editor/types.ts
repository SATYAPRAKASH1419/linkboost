// ─── Shared types & constants for the editor workspace ───────────────────────

import type { ButtonStyle, CornerStyle, PageThemeId } from './EditorPhonePreview';

export type { ButtonStyle, CornerStyle, PageThemeId };

export type EditorTab = 'blocks' | 'header' | 'themes' | 'ticker' | 'share';
export type BlockFilter = 'all' | 'product_card' | 'link' | 'header';
export type BlockLayout = 'classic' | 'youtube' | 'featured' | 'poster';
export type HeaderLayout =
  | 'classic'
  | 'spotlight'
  | 'banner'
  | 'framed'
  | 'minimal'
  | 'frosted'
  | 'cinema'
  | 'floating_dock'
  | 'glass_banner'
  | 'gallery_frame'
  | 'mesh_glow'
  | 'prism_glass'
  | 'halo_blur'
  | 'velvet_fade'
  | 'obsidian_glass';
export type TitleStyle = 'text' | 'logo';
export type FrameShape = 'arch' | 'squircle' | 'capsule' | 'seal' | 'prism';
export type AvatarSize = 'sm' | 'md' | 'lg';
export type AvatarShape = 'circle' | 'rounded' | 'square';
export type AvatarBorder = 'none' | 'solid' | 'gradient';
export type LogoAlignment = 'left' | 'center' | 'right';
export type UserPlan = 'free' | 'creator' | 'pro';
export type ProfileBadgeLabel = 'Creator' | 'Founder' | 'Coach' | 'Business' | 'Designer';

export type AnnouncementStyle =
  | 'marquee'
  | 'banner'
  | 'pill'
  | 'card'
  | 'glass_ribbon'
  | 'pulse_live'
  | 'gradient_glow'
  | 'countdown';
export type AnnouncementPosition = 'top' | 'below_header' | 'bottom';
export type AnnouncementBadge = 'none' | 'NEW' | 'LIVE' | 'SALE' | 'LIMITED';

export interface AnnouncementSettings {
  enabled: boolean;
  style: AnnouncementStyle;
  position: AnnouncementPosition;
  text: string;
  badge: AnnouncementBadge;
  ctaLabel: string;
  ctaUrl: string;
  bgColor: string;
  bgGradient: string | null;
  textColor: string;
  align: 'left' | 'center';
  scheduleEnabled: boolean;
  startsAt: string;
  endsAt: string;
}

export const DEFAULT_ANNOUNCEMENT_SETTINGS: AnnouncementSettings = {
  enabled: false,
  style: 'marquee',
  position: 'top',
  text: 'NEW DROP · 1:1 BOOKINGS OPEN ·',
  badge: 'none',
  ctaLabel: '',
  ctaUrl: '',
  bgColor: '#18181B',
  bgGradient: null,
  textColor: '#FFFFFF',
  align: 'center',
  scheduleEnabled: false,
  startsAt: '',
  endsAt: '',
};

export function isAnnouncementActiveNow(
  announcement: AnnouncementSettings,
  now: Date = new Date(),
): boolean {
  if (!announcement.enabled) return false;
  if (!announcement.scheduleEnabled) return true;

  if (announcement.startsAt) {
    const start = new Date(announcement.startsAt);
    if (!Number.isNaN(start.getTime()) && now < start) return false;
  }
  if (announcement.endsAt) {
    const end = new Date(announcement.endsAt);
    if (!Number.isNaN(end.getTime()) && now > end) return false;
  }
  return true;
}

export interface AdditionalProfileDetails {
  category: string;
  showCategory: boolean;
  designation: string;
  showDesignation: boolean;
  company: string;
  showCompany: boolean;
  location: string;
  showLocation: boolean;
  website: string;
  showWebsite: boolean;
  pronouns: string;
  showPronouns: boolean;
  badgeEnabled: boolean;
  badgeLabel: ProfileBadgeLabel;
}

export const DEFAULT_ADDITIONAL_DETAILS: AdditionalProfileDetails = {
  category: '',
  showCategory: false,
  designation: '',
  showDesignation: false,
  company: '',
  showCompany: false,
  location: '',
  showLocation: false,
  website: '',
  showWebsite: false,
  pronouns: '',
  showPronouns: false,
  badgeEnabled: false,
  badgeLabel: 'Creator',
};

export interface AvatarTransform {
  zoom: number;
  offsetX: number;
  offsetY: number;
}

export const DEFAULT_AVATAR_TRANSFORM: AvatarTransform = {
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
};

export interface HeaderBioSettings {
  displayName: string;
  bio: string;
  avatarUrl: string | null;
  avatarTransform: AvatarTransform;
  headerLayout: HeaderLayout;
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
}

export function createDefaultHeaderBioSettings(
  displayName = '',
  bio = '',
): HeaderBioSettings {
  return {
    displayName,
    bio,
    avatarUrl: null,
    avatarTransform: DEFAULT_AVATAR_TRANSFORM,
    headerLayout: 'classic',
    frameShape: 'arch',
    headerBannerColor: '#5C0F1B',
    showHandle: false,
    showHeader: true,
    showAvatar: true,
    showDisplayName: true,
    showBio: true,
    showDetails: true,
    avatarSize: 'md',
    avatarShape: 'circle',
    avatarBorder: 'none',
    avatarBorderWidth: 2,
    titleStyle: 'text',
    titleLogoUrl: null,
    titleLogoAlt: '',
    showTitleLogo: true,
    titleLogoWidth: 130,
    titleLogoAlign: 'center',
    altTitleFont: false,
    titleColor: '#18181B',
    details: { ...DEFAULT_ADDITIONAL_DETAILS },
  };
}
export type SocialPlatform = 'instagram' | 'youtube' | 'x' | 'website';
export type DesignPanel = 'theme' | 'wallpaper' | 'buttons' | 'text' | 'colors';
export type WallpaperStyle = 'fill' | 'gradient' | 'blur' | 'pattern' | 'image' | 'video';
export type ShadowStyle = 'none' | 'soft' | 'strong' | 'hard';
export type CornerIdx = 0 | 1 | 2 | 3;

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  url: string;
  enabled: boolean;
}

export type BlockCategory =
  | 'suggested'
  | 'commerce'
  | 'social'
  | 'media'
  | 'contact'
  | 'events'
  | 'text'
  | 'all';

export type BlockKind =
  | 'link'
  | 'header'
  | 'text_note'
  // Commerce
  | 'coaching'
  | 'digital_product'
  | 'course'
  | 'bundle'
  | 'affiliate_product'
  | 'discount_code'
  // Social
  | 'instagram'
  | 'tiktok'
  | 'tiktok_profile'
  | 'x_post'
  | 'threads'
  | 'linkedin'
  | 'discord'
  | 'telegram'
  | 'reviews'
  | 'facebook'
  // Media
  | 'video'
  | 'youtube'
  | 'tiktok_video'
  | 'vimeo'
  | 'spotify'
  | 'apple_podcasts'
  | 'pdf_display'
  | 'image_gallery'
  // Contact
  | 'contact_form'
  | 'messaging'
  | 'email_signup'
  | 'contact_details'
  | 'faqs'
  | 'google_maps'
  | 'calendly'
  // Events
  | 'event'
  | 'tour_dates';

export type BlockMeta = Record<string, string | boolean | string[] | undefined>;

export interface EditorBlock {
  id: string;
  type: 'link' | 'product_card' | 'header';
  kind?: BlockKind;
  category?: BlockCategory;
  layout?: BlockLayout;
  title: string;
  subtitle: string;
  url?: string;
  price?: string;
  thumbnailUrl?: string;
  meta?: BlockMeta;
  clicks: number;
  enabled: boolean;
}

// ─── Design panel shared state ────────────────────────────────────────────────

export type WallpaperAspectRatio = '9:16' | '4:5' | '16:9' | 'fill';
export type WallpaperPatternType = 'dots' | 'grid' | 'diagonal' | 'checker' | 'cross' | 'rings';

export interface WallpaperCustomOptions {
  gradientEndColor: string;
  gradientAngle: number;
  ambientColor1: string;
  ambientColor2: string;
  patternType: WallpaperPatternType;
  patternColor: string;
  patternOpacity: number;
  patternSize: number;
}

export const DEFAULT_WALLPAPER_OPTIONS: WallpaperCustomOptions = {
  gradientEndColor: '#FDEBED',
  gradientAngle: 145,
  ambientColor1: '#E23744',
  ambientColor2: '#F59E0B',
  patternType: 'dots',
  patternColor: '#18181B',
  patternOpacity: 16,
  patternSize: 18,
};

export interface WallpaperTransform {
  zoom: number;
  offsetX: number;
  offsetY: number;
  aspectRatio: WallpaperAspectRatio;
  overlayOpacity: number;
}

export const DEFAULT_WALLPAPER_TRANSFORM: WallpaperTransform = {
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
  aspectRatio: '9:16',
  overlayOpacity: 25,
};

export interface DesignState {
  selectedTheme: PageThemeId;
  wallpaperStyle: WallpaperStyle;
  wallpaperImageUrl?: string | null;
  wallpaperVideoUrl?: string | null;
  wallpaperTransform?: WallpaperTransform;
  wallpaperOptions?: WallpaperCustomOptions;
  bgColor: string;
  buttonStyle: ButtonStyle;
  cornerIdx: CornerIdx;
  btnShadow: ShadowStyle;
  btnShadowColor?: string;
  btnColor: string;
  btnTextColor: string;
  pageFont: string;
  pageTextColor: string;
  altTitleFont: boolean;
  titleColor: string;
}

// ─── QR & Share Card Settings ─────────────────────────────────────────────────

export type QrStyleId = 'classic' | 'material' | 'orbit' | 'ember' | 'prism' | 'noir' | 'custom';
export type QrModuleStyle = 'square' | 'rounded' | 'dots' | 'diamond';
export type QrEyeStyle = 'square' | 'rounded' | 'circle';
export type QrBadgeStyle = 'none' | 'initial' | 'mark';
export type QrShineEffect = 'off' | 'sweep' | 'sparkle';
export type QrShineTint = 'white' | 'gold' | 'prism';

export interface QrCodeSettings {
  style: QrStyleId;
  moduleStyle: QrModuleStyle;
  eyeStyle: QrEyeStyle;
  badge: QrBadgeStyle;
  shine: QrShineEffect;
  shineStrength: number;
  shineSpeed: number;
  shineTint: QrShineTint;
  fgColor: string;
  fgColor2: string;
  gradient: boolean;
  colorfulCorners: boolean;
  bgColor: string;
  caption: string;
  showShareButton: boolean;
  showDownloadQr: boolean;
  showShareActions: boolean;
}

export interface QrStylePreset {
  id: Exclude<QrStyleId, 'custom'>;
  name: string;
  pro?: boolean;
  settings: Omit<QrCodeSettings, 'style' | 'caption' | 'showShareButton' | 'showDownloadQr' | 'showShareActions'>;
}

export const QR_STYLE_PRESETS: QrStylePreset[] = [
  {
    id: 'classic',
    name: 'Classic',
    settings: {
      moduleStyle: 'square',
      eyeStyle: 'square',
      badge: 'none',
      shine: 'off',
      shineStrength: 70,
      shineSpeed: 50,
      shineTint: 'white',
      fgColor: '#0B0B0B',
      fgColor2: '#0B0B0B',
      gradient: false,
      colorfulCorners: false,
      bgColor: '#FFFFFF',
    },
  },
  {
    id: 'prism',
    name: 'Prism',
    settings: {
      moduleStyle: 'dots',
      eyeStyle: 'circle',
      badge: 'initial',
      shine: 'off',
      shineStrength: 70,
      shineSpeed: 50,
      shineTint: 'white',
      fgColor: '#161616',
      fgColor2: '#161616',
      gradient: false,
      colorfulCorners: true,
      bgColor: '#FFFFFF',
    },
  },
  {
    id: 'material',
    name: 'Material',
    pro: true,
    settings: {
      moduleStyle: 'rounded',
      eyeStyle: 'rounded',
      badge: 'initial',
      shine: 'off',
      shineStrength: 70,
      shineSpeed: 50,
      shineTint: 'white',
      fgColor: '#4F378B',
      fgColor2: '#4F378B',
      gradient: false,
      colorfulCorners: false,
      bgColor: '#EADDFF',
    },
  },
  {
    id: 'orbit',
    name: 'Orbit',
    pro: true,
    settings: {
      moduleStyle: 'dots',
      eyeStyle: 'circle',
      badge: 'initial',
      shine: 'off',
      shineStrength: 70,
      shineSpeed: 50,
      shineTint: 'white',
      fgColor: '#2AABEE',
      fgColor2: '#1B5FD1',
      gradient: true,
      colorfulCorners: false,
      bgColor: '#FFFFFF',
    },
  },
  {
    id: 'ember',
    name: 'Ember',
    pro: true,
    settings: {
      moduleStyle: 'rounded',
      eyeStyle: 'rounded',
      badge: 'mark',
      shine: 'off',
      shineStrength: 70,
      shineSpeed: 50,
      shineTint: 'white',
      fgColor: '#FF8A00',
      fgColor2: '#E5005A',
      gradient: true,
      colorfulCorners: false,
      bgColor: '#FFF6EE',
    },
  },
  {
    id: 'noir',
    name: 'Noir',
    pro: true,
    settings: {
      moduleStyle: 'square',
      eyeStyle: 'rounded',
      badge: 'mark',
      shine: 'off',
      shineStrength: 70,
      shineSpeed: 50,
      shineTint: 'white',
      fgColor: '#F3DFAE',
      fgColor2: '#B8863B',
      gradient: true,
      colorfulCorners: false,
      bgColor: '#0C0A09',
    },
  },
];

export const DEFAULT_QR_SETTINGS: QrCodeSettings = {
  style: 'classic',
  ...QR_STYLE_PRESETS[0].settings,
  caption: 'Scan to open my page',
  showShareButton: true,
  showDownloadQr: true,
  showShareActions: true,
};

export interface DesignSetters {
  setDesignPanel: (p: DesignPanel) => void;
  setSelectedTheme: (t: PageThemeId) => void;
  setWallpaperStyle: (s: WallpaperStyle) => void;
  setWallpaperImageUrl?: (url: string | null) => void;
  setWallpaperVideoUrl?: (url: string | null) => void;
  setWallpaperTransform?: (t: WallpaperTransform) => void;
  setWallpaperOptions?: (patch: Partial<WallpaperCustomOptions>) => void;
  setBgColor: (c: string) => void;
  setButtonStyle: (s: ButtonStyle) => void;
  setCornerIdx: (i: CornerIdx) => void;
  setBtnShadow: (s: ShadowStyle) => void;
  setBtnShadowColor?: (c: string) => void;
  setBtnColor: (c: string) => void;
  setBtnTextColor: (c: string) => void;
  setPageFont: (f: string) => void;
  setPageTextColor: (c: string) => void;
  setAltTitleFont: (v: boolean) => void;
  setTitleColor: (c: string) => void;
}

// ─── Constants ────────────────────────────────────────────────────────────────

export const TABS: { id: EditorTab; label: string }[] = [
  { id: 'blocks', label: 'Blocks' },
  { id: 'header', label: 'Header & Bio' },
  { id: 'themes', label: 'Theme' },
  { id: 'ticker', label: 'Announcement' },
  { id: 'share',  label: 'Share & QR' },
];

export const THEME_CURATED: {
  id: PageThemeId;
  name: string;
  bg: string;
  btn: string;
  btnText: string;
  text: string;
}[] = [
  { id: 'porcelain', name: 'Porcelain', bg: '#FAF8F5', btn: '#FFFFFF', btnText: '#18181B', text: '#18181B' },
  { id: 'wine',      name: 'Wine',      bg: '#5C0F1B', btn: '#FDEBED', btnText: '#2A0A10', text: '#FDEBED' },
  { id: 'blush',     name: 'Blush',     bg: '#FDEBED', btn: '#FFFFFF', btnText: '#5C0F1B', text: '#5C0F1B' },
  { id: 'ink',       name: 'Obsidian',  bg: '#18181B', btn: '#2B2B30', btnText: '#F4F4F5', text: '#F4F4F5' },
  { id: 'cranberry', name: 'Cranberry', bg: '#E23744', btn: '#FFFFFF', btnText: '#5C0F1B', text: '#FFFFFF' },
];

export const PAGE_FONTS = [
  'Plus Jakarta Sans',
  'Inter',
  'DM Sans',
  'Outfit',
  'Playfair Display',
  'Lora',
  'JetBrains Mono',
  'Space Mono',
  'Raleway',
  'Nunito',
];

export const INITIAL_BLOCKS: EditorBlock[] = [
  {
    id: 'starter-product',
    type: 'product_card',
    title: '1:1 Strategy Call',
    subtitle: '₹499 · External checkout',
    price: '₹499',
    clicks: 0,
    enabled: true,
  },
  {
    id: 'starter-link',
    type: 'link',
    title: 'Read my weekly newsletter',
    subtitle: 'Standard URL block',
    clicks: 0,
    enabled: true,
  },
];

export const INITIAL_SOCIALS: SocialLinkItem[] = [
  { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/', enabled: true },
  { id: 'youtube', label: 'YouTube', url: 'https://youtube.com/', enabled: true },
  { id: 'x', label: 'X', url: 'https://x.com/', enabled: true },
  { id: 'website', label: 'Website', url: '', enabled: false },
];

export const BLOCK_BADGE: Record<
  EditorBlock['type'],
  { label: string; badgeClass: string; tileClass: string }
> = {
  product_card: {
    label: 'Product',
    badgeClass: 'bg-surface-panel text-text-primary border border-border-subtle',
    tileClass: 'bg-wine text-blush',
  },
  link: {
    label: 'Link',
    badgeClass: 'bg-surface-panel text-text-muted border border-border-subtle',
    tileClass: 'bg-ink text-white',
  },
  header: {
    label: 'Header',
    badgeClass: 'bg-surface-subtle text-text-secondary',
    tileClass: 'bg-surface-panel text-text-secondary border border-border-subtle',
  },
};
