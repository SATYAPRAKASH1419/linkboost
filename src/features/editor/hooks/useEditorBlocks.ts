"use client";

import { useState } from "react";
import {
  INITIAL_BLOCKS,
  INITIAL_SOCIALS,
} from "@/features/editor/data/constants";
import type {
  BlockCategory,
  BlockFilter,
  BlockKind,
  EditorBlock,
  SocialLinkItem,
  SocialPlatform,
} from "@/features/editor/types";

export interface AddBlockInput {
  type: EditorBlock["type"];
  layout?: EditorBlock["layout"];
  kind?: BlockKind;
  category?: BlockCategory;
  title: string;
  subtitle?: string;
  url?: string;
  price?: string;
  thumbnailUrl?: string;
  meta?: EditorBlock["meta"];
}

export function useEditorBlocks(
  initialBlocks?: EditorBlock[],
  initialSocials?: SocialLinkItem[],
) {
  const [blocks, setBlocks] = useState<EditorBlock[]>(() =>
    Array.isArray(initialBlocks) ? initialBlocks : INITIAL_BLOCKS,
  );
  const [socials, setSocials] = useState<SocialLinkItem[]>(() =>
    Array.isArray(initialSocials) ? initialSocials : INITIAL_SOCIALS,
  );
  const [past, setPast] = useState<
    { blocks: EditorBlock[]; socials: SocialLinkItem[] }[]
  >([]);
  const [future, setFuture] = useState<
    { blocks: EditorBlock[]; socials: SocialLinkItem[] }[]
  >([]);
  const [filter, setFilter] = useState<BlockFilter>("all");
  const [showAddBar, setShowAddBar] = useState(false);
  const [hoveredBlockId, setHoveredBlockId] = useState<string | null>(null);

  function commitBlocks(updater: (prev: EditorBlock[]) => EditorBlock[]) {
    setBlocks((prev) => {
      const next = updater(prev);
      if (next === prev) return prev;
      setPast((p) => [...p.slice(-24), { blocks: prev, socials }]);
      setFuture([]);
      return next;
    });
  }

  function commitSocials(
    updater: (prev: SocialLinkItem[]) => SocialLinkItem[],
  ) {
    setSocials((prev) => {
      const next = updater(prev);
      if (next === prev) return prev;
      setPast((p) => [...p.slice(-24), { blocks, socials: prev }]);
      setFuture([]);
      return next;
    });
  }

  function undo() {
    setPast((p) => {
      if (p.length === 0) return p;
      const previous = p[p.length - 1];
      setFuture((f) => [{ blocks, socials }, ...f]);
      setBlocks(previous.blocks);
      setSocials(previous.socials);
      return p.slice(0, -1);
    });
  }

  function redo() {
    setFuture((f) => {
      if (f.length === 0) return f;
      const [next, ...rest] = f;
      setPast((p) => [...p.slice(-24), { blocks, socials }]);
      setBlocks(next.blocks);
      setSocials(next.socials);
      return rest;
    });
  }

  function toggleSocial(id: SocialPlatform) {
    commitSocials((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)),
    );
  }

  function updateSocialUrl(id: SocialPlatform, url: string) {
    commitSocials((prev) => prev.map((s) => (s.id === id ? { ...s, url } : s)));
  }

  function handleAddBlock(input: AddBlockInput) {
    const trimmedTitle = input.title.trim();
    if (!trimmedTitle) return;

    const trimmedUrl = input.url?.trim() || undefined;
    const trimmedPrice = input.price?.trim() || undefined;
    const defaultSubtitleMap: Record<EditorBlock["type"], string> = {
      link: trimmedUrl
        ? trimmedUrl.replace(/^https?:\/\//, "")
        : "Standard URL block",
      product_card: trimmedPrice
        ? `${trimmedPrice} Â· External checkout`
        : "External checkout link",
      header: "Section header",
    };

    commitBlocks((prev) => [
      ...prev,
      {
        id: `block-${Date.now()}`,
        type: input.type,
        kind: input.kind,
        category: input.category,
        layout: input.layout ?? "classic",
        title: trimmedTitle,
        subtitle: input.subtitle?.trim() || defaultSubtitleMap[input.type],
        url: trimmedUrl,
        price: trimmedPrice,
        thumbnailUrl: input.thumbnailUrl,
        meta: input.meta,
        clicks: 0,
        enabled: true,
      },
    ]);
    setShowAddBar(false);
  }

  function updateBlock(id: string, patch: Partial<EditorBlock>) {
    commitBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    );
  }

  function duplicateBlock(id: string) {
    commitBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === id);
      if (idx === -1) return prev;
      const source = prev[idx];
      const copy: EditorBlock = {
        ...source,
        id: `block-${Date.now()}`,
        title: `${source.title} (copy)`,
        clicks: 0,
      };
      const next = [...prev];
      next.splice(idx + 1, 0, copy);
      return next;
    });
  }

  function toggleBlock(id: string) {
    commitBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, enabled: !b.enabled } : b)),
    );
  }

  function reorderBlock(fromIndex: number, toIndex: number) {
    if (
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= blocks.length ||
      toIndex >= blocks.length
    ) {
      return;
    }
    commitBlocks((prev) => {
      const next = [...prev];
      const [item] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, item);
      return next;
    });
  }

  function removeBlock(id: string) {
    commitBlocks((prev) => prev.filter((b) => b.id !== id));
  }

  function reorderSocial(fromIndex: number, toIndex: number) {
    if (
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= socials.length ||
      toIndex >= socials.length
    ) {
      return;
    }
    commitSocials((prev) => {
      const next = [...prev];
      const [item] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, item);
      return next;
    });
  }

  return {
    blocks,
    setBlocks,
    socials,
    setSocials,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    undo,
    redo,
    filter,
    setFilter,
    showAddBar,
    setShowAddBar,
    hoveredBlockId,
    setHoveredBlockId,
    toggleSocial,
    updateSocialUrl,
    reorderSocial,
    handleAddBlock,
    updateBlock,
    duplicateBlock,
    toggleBlock,
    reorderBlock,
    removeBlock,
  };
}
