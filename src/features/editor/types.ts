// â”€â”€â”€ Shared types for the editor workspace â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

import type {
  ButtonStyle,
  CornerStyle,
  PageThemeId,
} from "@/features/editor/components/EditorPhonePreview";

export type { ButtonStyle, CornerStyle, PageThemeId };

export type EditorTab = "blocks" | "header" | "themes" | "ticker" | "share";
export type BlockFilter = "all" | "product_card" | "link" | "header";
export type BlockLayout = "classic" | "youtube" | "featured" | "poster";
export type HeaderLayout =
  | "classic"
  | "spotlight"
  | "banner"
  | "framed"
  | "minimal"
  | "frosted"
  | "cinema"
  | "floating_dock"
  | "glass_banner"
  | "gallery_frame"
  | "mesh_glow"
  | "prism_glass"
  | "halo_blur"
  | "velvet_fade"
  | "obsidian_glass";
export type TitleStyle = "text" | "logo";
export type FrameShape = "arch" | "squircle" | "capsule" | "seal" | "prism";
export type AvatarSize = "sm" | "md" | "lg";
export type AvatarShape = "circle" | "rounded" | "square";
export type AvatarBorder = "none" | "solid" | "gradient";
export type LogoAlignment = "left" | "center" | "right";
export type UserPlan = "free" | "creator" | "pro";
export type ProfileBadgeLabel =
  "Creator" | "Founder" | "Coach" | "Business" | "Designer";

export type AnnouncementStyle =
  | "marquee"
  | "banner"
  | "pill"
  | "card"
  | "glass_ribbon"
  | "pulse_live"
  | "gradient_glow"
  | "countdown";
export type AnnouncementPosition = "top" | "below_header" | "bottom";
export type AnnouncementBadge = "none" | "NEW" | "LIVE" | "SALE" | "LIMITED";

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
  align: "left" | "center";
  scheduleEnabled: boolean;
  startsAt: string;
  endsAt: string;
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

export interface AvatarTransform {
  zoom: number;
  offsetX: number;
  offsetY: number;
}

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

export type SocialPlatform = "instagram" | "youtube" | "x" | "website";
export type DesignPanel = "theme" | "wallpaper" | "buttons" | "text" | "colors";
export type WallpaperStyle =
  "fill" | "gradient" | "blur" | "pattern" | "image" | "video";
export type ShadowStyle = "none" | "soft" | "strong" | "hard";
export type CornerIdx = 0 | 1 | 2 | 3;

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  url: string;
  enabled: boolean;
}

export type BlockCategory =
  | "suggested"
  | "commerce"
  | "social"
  | "media"
  | "contact"
  | "events"
  | "text"
  | "all";

export type BlockKind =
  | "link"
  | "header"
  | "text_note"
  // Commerce
  | "coaching"
  | "digital_product"
  | "course"
  | "bundle"
  | "affiliate_product"
  | "discount_code"
  // Social
  | "instagram"
  | "tiktok"
  | "tiktok_profile"
  | "x_post"
  | "threads"
  | "linkedin"
  | "discord"
  | "telegram"
  | "reviews"
  | "facebook"
  // Media
  | "video"
  | "youtube"
  | "tiktok_video"
  | "vimeo"
  | "spotify"
  | "apple_podcasts"
  | "pdf_display"
  | "image_gallery"
  // Contact
  | "contact_form"
  | "messaging"
  | "email_signup"
  | "contact_details"
  | "faqs"
  | "google_maps"
  | "calendly"
  // Events
  | "event"
  | "tour_dates";

export type BlockMeta = Record<string, string | boolean | string[] | undefined>;

export interface EditorBlock {
  id: string;
  type: "link" | "product_card" | "header";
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

// â”€â”€â”€ Design panel shared state â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export type WallpaperAspectRatio = "9:16" | "4:5" | "16:9" | "fill";
export type WallpaperPatternType =
  "dots" | "grid" | "diagonal" | "checker" | "cross" | "rings";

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

export interface WallpaperTransform {
  zoom: number;
  offsetX: number;
  offsetY: number;
  aspectRatio: WallpaperAspectRatio;
  overlayOpacity: number;
}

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

// â”€â”€â”€ QR & Share Card Settings â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export type QrStyleId =
  "classic" | "material" | "orbit" | "ember" | "prism" | "noir" | "custom";
export type QrModuleStyle = "square" | "rounded" | "dots" | "diamond";
export type QrEyeStyle = "square" | "rounded" | "circle";
export type QrBadgeStyle = "none" | "initial" | "mark";
export type QrShineEffect = "off" | "sweep" | "sparkle";
export type QrShineTint = "white" | "gold" | "prism";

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
  id: Exclude<QrStyleId, "custom">;
  name: string;
  pro?: boolean;
  settings: Omit<
    QrCodeSettings,
    | "style"
    | "caption"
    | "showShareButton"
    | "showDownloadQr"
    | "showShareActions"
  >;
}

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
