import type {
  AdditionalProfileDetails,
  AvatarTransform,
  FrameShape,
  HeaderLayout,
  ProfileBadgeLabel,
} from "../../types";

export const DEFAULT_ADDITIONAL_DETAILS: AdditionalProfileDetails = {
  category: "",
  showCategory: false,
  designation: "",
  showDesignation: false,
  company: "",
  showCompany: false,
  location: "",
  showLocation: false,
  website: "",
  showWebsite: false,
  pronouns: "",
  showPronouns: false,
  badgeEnabled: false,
  badgeLabel: "Creator",
};

export const DEFAULT_AVATAR_TRANSFORM: AvatarTransform = {
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
};

export const STANDARD_LAYOUTS: {
  id: HeaderLayout;
  label: string;
  desc: string;
}[] = [
  { id: "classic", label: "Portrait", desc: "Centered avatar & bio" },
  { id: "spotlight", label: "Spotlight", desc: "Faded full-bleed hero" },
  { id: "banner", label: "Cover", desc: "Top banner & avatar" },
  { id: "framed", label: "Sculpted", desc: "Custom cutout frame" },
  { id: "minimal", label: "Editorial", desc: "Compact left-aligned" },
];

export const PRO_LAYOUTS: {
  id: HeaderLayout;
  label: string;
  desc: string;
}[] = [
  { id: "frosted", label: "Frosted", desc: "Blurred glass card" },
  { id: "cinema", label: "Cinema", desc: "Widescreen vignette" },
  {
    id: "floating_dock",
    label: "Floating Dock",
    desc: "Overlapping info card",
  },
  { id: "glass_banner", label: "Glass Cover", desc: "Overlay bar on cover" },
  { id: "gallery_frame", label: "Gallery", desc: "Framed print card" },
  { id: "mesh_glow", label: "Ambient Glow", desc: "Soft radial aura" },
  { id: "prism_glass", label: "Prism Glass", desc: "Split glass card" },
  { id: "halo_blur", label: "Soft Halo", desc: "Halo backdrop blur" },
  { id: "velvet_fade", label: "Velvet Fade", desc: "Top-down color fade" },
  { id: "obsidian_glass", label: "Dark Glass", desc: "Moody smoked card" },
];

export const REQUIRES_PHOTO: Record<HeaderLayout, boolean> = {
  classic: false,
  spotlight: true,
  banner: false,
  framed: false,
  minimal: false,
  frosted: true,
  cinema: true,
  floating_dock: false,
  glass_banner: true,
  gallery_frame: true,
  mesh_glow: false,
  prism_glass: true,
  halo_blur: true,
  velvet_fade: true,
  obsidian_glass: true,
};

export const FRAME_SHAPES: { id: FrameShape; label: string }[] = [
  { id: "arch", label: "Arch" },
  { id: "squircle", label: "Squircle" },
  { id: "capsule", label: "Capsule" },
  { id: "seal", label: "Seal" },
  { id: "prism", label: "Prism" },
];

export const CATEGORY_SUGGESTIONS = [
  "Content Creator",
  "Digital Marketer",
  "Designer",
  "Coach",
  "Consultant",
  "Educator",
  "Founder",
  "Freelancer",
];

export const DESIGNATION_SUGGESTIONS = [
  "Founder",
  "Content Creator",
  "CEO",
  "Marketing Consultant",
  "Freelance Designer",
];

export const PRONOUN_SUGGESTIONS = ["He/Him", "She/Her", "They/Them"];
export const BADGE_LABELS: ProfileBadgeLabel[] = [
  "Creator",
  "Founder",
  "Coach",
  "Business",
  "Designer",
];

export function isValidWebsiteUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    return (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      parsed.hostname.includes(".")
    );
  } catch {
    return false;
  }
}
