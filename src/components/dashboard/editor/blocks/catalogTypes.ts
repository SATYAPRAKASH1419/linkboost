import type {
  BlockCategory,
  BlockKind,
  BlockLayout,
  EditorBlock,
} from "../types";

export type FieldType =
  | "text"
  | "url"
  | "textarea"
  | "select"
  | "toggle"
  | "number"
  | "gallery"
  | "checklist";

export interface BlockFieldDef {
  key: string; // 'title' | 'url' | 'price' | 'subtitle' | meta key
  target: "core" | "meta";
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  helperText?: string;
  defaultValue?: string | boolean | string[];
  options?: { value: string; label: string }[];
  halfWidth?: boolean;
}

export interface BlockCatalogItem {
  kind: BlockKind;
  category: Exclude<BlockCategory, "suggested" | "all">;
  sectionLabel?: string;
  blockType: EditorBlock["type"];
  defaultLayout: BlockLayout;
  title: string;
  description: string;
  badge?: string;
  suggested?: boolean;
  supportsLayout?: boolean;
  supportsThumbnail?: boolean;
  thumbnailLabel?: string;
  thumbnailHint?: string;
  fields: BlockFieldDef[];
}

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
