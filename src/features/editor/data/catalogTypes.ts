import type {
  BlockCategory,
  BlockKind,
  BlockLayout,
  EditorBlock,
} from "@/features/editor/types";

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
