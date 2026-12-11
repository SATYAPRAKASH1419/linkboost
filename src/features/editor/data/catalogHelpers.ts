import type {
  BlockCategory,
  BlockKind,
  BlockMeta,
  EditorBlock,
} from "@/features/editor/types";
import { BLOCK_CATALOG } from "@/features/editor/data/catalogData";
import type { BlockCatalogItem } from "@/features/editor/data/catalogTypes";

const V1_ALLOWED_KINDS = new Set<BlockKind>([
  "link",
  "header",
  "text_note",
  // Commerce
  "coaching",
  "digital_product",
  "course",
  "bundle",
  "affiliate_product",
  "discount_code",
  // Social
  "instagram",
  "tiktok",
  "x_post",
  "threads",
  "linkedin",
  "facebook",
  "discord",
  "telegram",
  "reviews",
  // Media
  "youtube",
  "spotify",
  "apple_podcasts",
  "pdf_display",
  "image_gallery",
  // Contact
  "contact_form",
  "email_signup",
  "messaging",
  "contact_details",
  "faqs",
  "google_maps",
  "calendly",
]);

const V1_POPULAR_KINDS = new Set<BlockKind>([
  "youtube",
  "instagram",
  "digital_product",
  "coaching",
  "email_signup",
  "tiktok",
]);

export const V1_CATALOG: BlockCatalogItem[] = BLOCK_CATALOG.filter((item) =>
  V1_ALLOWED_KINDS.has(item.kind),
).map((item) => ({
  ...item,
  suggested: V1_POPULAR_KINDS.has(item.kind),
}));

export function getCatalogItem(kind?: BlockKind): BlockCatalogItem | undefined {
  if (!kind) return undefined;
  return BLOCK_CATALOG.find((item) => item.kind === kind);
}

export function extractYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace(/^\//, "").split("/")[0];
      return id || null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v");
      if (v) return v;
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (parts[0] === "shorts" || parts[0] === "embed")
        return parts[1] ?? null;
    }
  } catch {
    return null;
  }
  return null;
}

export function extractYouTubeThumb(url: string): string | undefined {
  const id = extractYouTubeVideoId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : undefined;
}

export function looksLikeUrl(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  if (/^https?:\/\//i.test(trimmed)) return true;
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i.test(trimmed);
}

export function detectBlockFromUrl(rawInput: string): {
  item: BlockCatalogItem;
  normalizedUrl: string;
  suggestedTitle: string;
} {
  const trimmed = rawInput.trim();
  const normalizedUrl = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  const lower = normalizedUrl.toLowerCase();

  let kind: BlockKind = "link";
  let suggestedTitle = "Visit link";

  if (lower.includes("youtube.com") || lower.includes("youtu.be")) {
    kind = "youtube";
    suggestedTitle = "Watch on YouTube";
  } else if (lower.includes("instagram.com")) {
    kind = "instagram";
    suggestedTitle = "Follow on Instagram";
  } else if (lower.includes("tiktok.com")) {
    kind = "tiktok";
    suggestedTitle = "Follow on TikTok";
  } else if (
    lower.includes("open.spotify.com") ||
    lower.includes("spotify.com")
  ) {
    kind = "spotify";
    suggestedTitle = "Listen on Spotify";
  } else if (lower.includes("x.com") || lower.includes("twitter.com")) {
    kind = "x_post";
    suggestedTitle = "Follow on X";
  } else if (lower.includes("threads.net")) {
    kind = "threads";
    suggestedTitle = "Follow on Threads";
  } else if (lower.includes("linkedin.com")) {
    kind = "linkedin";
    suggestedTitle = "Connect on LinkedIn";
  } else if (lower.includes("facebook.com")) {
    kind = "facebook";
    suggestedTitle = "Connect on Facebook";
  } else if (lower.includes("discord.gg") || lower.includes("discord.com")) {
    kind = "discord";
    suggestedTitle = "Join our Discord";
  } else if (lower.includes("t.me/") || lower.includes("telegram.me/")) {
    kind = "telegram";
    suggestedTitle = "Join on Telegram";
  } else if (lower.includes("podcasts.apple.com")) {
    kind = "apple_podcasts";
    suggestedTitle = "Listen on Apple Podcasts";
  } else if (lower.endsWith(".pdf")) {
    kind = "pdf_display";
    suggestedTitle = "View PDF document";
  } else if (lower.includes("calendly.com")) {
    kind = "calendly";
    suggestedTitle = "Book a call on Calendly";
  } else if (
    lower.includes("maps.google.") ||
    lower.includes("goo.gl/maps") ||
    lower.includes("maps.app.goo.gl")
  ) {
    kind = "google_maps";
    suggestedTitle = "View location on Google Maps";
  } else if (lower.includes("wa.me") || lower.startsWith("mailto:")) {
    kind = "messaging";
    suggestedTitle = "Message me";
  } else {
    try {
      const host = new URL(normalizedUrl).hostname.replace(/^www\./, "");
      suggestedTitle = host;
    } catch {
      suggestedTitle = "Visit link";
    }
  }

  const item = getCatalogItem(kind) ?? BLOCK_CATALOG[0];
  return { item, normalizedUrl, suggestedTitle };
}

export function buildBlockSubtitle(
  kind: BlockKind | undefined,
  url: string | undefined,
  price: string | undefined,
  meta: BlockMeta | undefined,
  fallbackType: EditorBlock["type"],
): string {
  const cleanUrl = url?.trim().replace(/^https?:\/\//, "");
  switch (kind) {
    case "coaching": {
      const dur = typeof meta?.duration === "string" ? meta.duration : "";
      return (
        [dur, price, cleanUrl].filter(Boolean).join(" Â· ") ||
        "1:1 Coaching session"
      );
    }
    case "digital_product": {
      const fmt = typeof meta?.fileFormat === "string" ? meta.fileFormat : "";
      return (
        [fmt, price, cleanUrl].filter(Boolean).join(" Â· ") ||
        "Digital download"
      );
    }
    case "course": {
      const lessons =
        typeof meta?.lessonCount === "string" ? meta.lessonCount : "";
      return [lessons, price].filter(Boolean).join(" Â· ") || "Online course";
    }
    case "bundle": {
      const items =
        typeof meta?.includedItems === "string" ? meta.includedItems : "";
      return [price, items].filter(Boolean).join(" Â· ") || "Product bundle";
    }
    case "affiliate_product": {
      const brand = typeof meta?.brand === "string" ? meta.brand : "";
      const code =
        typeof meta?.promoCode === "string" ? `Code: ${meta.promoCode}` : "";
      return (
        [brand, price, code].filter(Boolean).join(" Â· ") ||
        "Affiliate recommendation"
      );
    }
    case "reviews": {
      const rating =
        typeof meta?.rating === "string" ? `${meta.rating} â˜…` : "";
      const count =
        typeof meta?.reviewCount === "string" ? meta.reviewCount : "";
      return [rating, count].filter(Boolean).join(" Â· ") || "Google Reviews";
    }
    case "event":
    case "tour_dates": {
      const date = typeof meta?.eventDate === "string" ? meta.eventDate : "";
      const venue = typeof meta?.venue === "string" ? meta.venue : "";
      return (
        [date, venue, price].filter(Boolean).join(" Â· ") || "Upcoming event"
      );
    }
    case "spotify": {
      const artist = typeof meta?.artist === "string" ? meta.artist : "";
      const audioType =
        typeof meta?.audioType === "string" ? meta.audioType : "";
      return (
        [audioType, artist, cleanUrl].filter(Boolean).join(" Â· ") || "Spotify"
      );
    }
    case "apple_podcasts": {
      const show = typeof meta?.showName === "string" ? meta.showName : "";
      return [show, cleanUrl].filter(Boolean).join(" Â· ") || "Apple Podcasts";
    }
    case "pdf_display": {
      const pages = typeof meta?.pageCount === "string" ? meta.pageCount : "";
      return [pages, cleanUrl].filter(Boolean).join(" Â· ") || "PDF Document";
    }
    case "image_gallery": {
      const imgs = Array.isArray(meta?.galleryImages) ? meta.galleryImages : [];
      return imgs.length > 0
        ? `${imgs.length} image${imgs.length === 1 ? "" : "s"}`
        : "Image gallery";
    }
    case "contact_form": {
      const fields = Array.isArray(meta?.fields) ? meta.fields : [];
      return fields.length > 0
        ? `Collects ${fields.join(", ")}`
        : "Contact form";
    }
    case "email_signup":
      return "Newsletter & email capture";
    case "messaging": {
      const ch =
        typeof meta?.channel === "string" ? meta.channel : "Direct message";
      return [ch, cleanUrl].filter(Boolean).join(" Â· ");
    }
    case "text_note": {
      const body = typeof meta?.body === "string" ? meta.body.trim() : "";
      return body ? body.slice(0, 72) : "Text note";
    }
    case "discount_code": {
      const code = typeof meta?.code === "string" ? `Code: ${meta.code}` : "";
      const disc =
        typeof meta?.discountValue === "string" ? meta.discountValue : "";
      return [disc, code].filter(Boolean).join(" Â· ") || "Discount code";
    }
    case "contact_details": {
      const email = typeof meta?.email === "string" ? meta.email : "";
      const phone = typeof meta?.phone === "string" ? meta.phone : "";
      return [email, phone].filter(Boolean).join(" Â· ") || "Contact details";
    }
    case "faqs": {
      const q1 = typeof meta?.q1 === "string" ? meta.q1 : "";
      return q1 || "Frequently asked questions";
    }
    case "google_maps": {
      const addr = typeof meta?.address === "string" ? meta.address : "";
      return addr || "Google Maps location";
    }
    case "calendly": {
      const dur = typeof meta?.duration === "string" ? meta.duration : "";
      return (
        [dur, cleanUrl].filter(Boolean).join(" Â· ") || "Calendly scheduling"
      );
    }
    default: {
      if (fallbackType === "header") return "Section header";
      if (fallbackType === "product_card") {
        return price
          ? `${price} Â· External checkout`
          : "External checkout link";
      }
      return cleanUrl || "Standard URL block";
    }
  }
}

export function isBlockSetupIncomplete(block: EditorBlock): boolean {
  if (block.type === "header") return false;
  if (block.kind === "text_note") {
    return !(typeof block.meta?.body === "string" && block.meta.body.trim());
  }
  if (
    block.kind === "contact_form" ||
    block.kind === "email_signup" ||
    block.kind === "faqs" ||
    block.kind === "contact_details"
  ) {
    return false;
  }
  if (block.kind === "discount_code") {
    return !(typeof block.meta?.code === "string" && block.meta.code.trim());
  }
  if (block.kind === "image_gallery") {
    const imgs = Array.isArray(block.meta?.galleryImages)
      ? block.meta.galleryImages
      : [];
    return imgs.length === 0 && !block.thumbnailUrl;
  }
  return !block.url?.trim();
}

export type {
  FieldType,
  BlockFieldDef,
  BlockCatalogItem,
} from "@/features/editor/data/catalogTypes";
export { BLOCK_CATALOG } from "@/features/editor/data/catalogData";

export const MODAL_CATEGORIES: { id: BlockCategory; label: string }[] = [
  { id: "suggested", label: "For you" },
  { id: "commerce", label: "Commerce" },
  { id: "social", label: "Social" },
  { id: "media", label: "Media" },
  { id: "contact", label: "Contact" },
  { id: "text", label: "Text" },
  { id: "all", label: "All" },
];

export const QUICK_ADD_CARDS: {
  id: "link" | "product" | "form";
  label: string;
  kind?: BlockKind;
  openCategory?: BlockCategory;
}[] = [
  { id: "link", label: "Link", kind: "link" },
  { id: "product", label: "Product", openCategory: "commerce" },
  { id: "form", label: "Form", kind: "contact_form" },
];
