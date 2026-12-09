import type { BlockCategory, BlockKind } from "../types";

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
