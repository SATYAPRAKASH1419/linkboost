import type {
  EditorBlock,
  EditorTab,
  SocialLinkItem,
} from "@/features/editor/types";

export const TABS: { id: EditorTab; label: string }[] = [
  { id: "blocks", label: "Blocks" },
  { id: "header", label: "Header & Bio" },
  { id: "themes", label: "Theme" },
  { id: "ticker", label: "Announcement" },
  { id: "share", label: "Share & QR" },
];

export const INITIAL_BLOCKS: EditorBlock[] = [
  {
    id: "starter-product",
    type: "product_card",
    title: "1:1 Strategy Call",
    subtitle: "â‚¹499 Â· External checkout",
    price: "â‚¹499",
    clicks: 0,
    enabled: true,
  },
  {
    id: "starter-link",
    type: "link",
    title: "Read my weekly newsletter",
    subtitle: "Standard URL block",
    clicks: 0,
    enabled: true,
  },
];

export const INITIAL_SOCIALS: SocialLinkItem[] = [
  {
    id: "instagram",
    label: "Instagram",
    url: "https://instagram.com/",
    enabled: true,
  },
  {
    id: "youtube",
    label: "YouTube",
    url: "https://youtube.com/",
    enabled: true,
  },
  { id: "x", label: "X", url: "https://x.com/", enabled: true },
  { id: "website", label: "Website", url: "", enabled: false },
];

export const BLOCK_BADGE: Record<
  EditorBlock["type"],
  { label: string; badgeClass: string; tileClass: string }
> = {
  product_card: {
    label: "Product",
    badgeClass:
      "bg-surface-panel text-text-primary border border-border-subtle",
    tileClass: "bg-wine text-blush",
  },
  link: {
    label: "Link",
    badgeClass: "bg-surface-panel text-text-muted border border-border-subtle",
    tileClass: "bg-ink text-white",
  },
  header: {
    label: "Header",
    badgeClass: "bg-surface-subtle text-text-secondary",
    tileClass:
      "bg-surface-panel text-text-secondary border border-border-subtle",
  },
};
