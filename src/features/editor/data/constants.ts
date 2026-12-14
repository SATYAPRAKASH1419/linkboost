import type { EditorBlock, SocialLinkItem } from "@/features/editor/types";

export const DEFAULT_SOCIAL_SLOTS: SocialLinkItem[] = [
  { id: "instagram", label: "Instagram", url: "", enabled: false },
  { id: "youtube", label: "YouTube", url: "", enabled: false },
  { id: "x", label: "X", url: "", enabled: false },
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
