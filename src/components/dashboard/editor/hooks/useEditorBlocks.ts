'use client';

import { useState } from 'react';
import {
  INITIAL_BLOCKS,
  INITIAL_SOCIALS,
  type BlockCategory,
  type BlockFilter,
  type BlockKind,
  type EditorBlock,
  type SocialLinkItem,
  type SocialPlatform,
} from '../types';

export interface AddBlockInput {
  type: EditorBlock['type'];
  layout?: EditorBlock['layout'];
  kind?: BlockKind;
  category?: BlockCategory;
  title: string;
  subtitle?: string;
  url?: string;
  price?: string;
  thumbnailUrl?: string;
  meta?: EditorBlock['meta'];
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
  const [filter, setFilter] = useState<BlockFilter>('all');
  const [showAddBar, setShowAddBar] = useState(false);
  const [hoveredBlockId, setHoveredBlockId] = useState<string | null>(null);

  function toggleSocial(id: SocialPlatform) {
    setSocials((prev) => prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)));
  }

  function updateSocialUrl(id: SocialPlatform, url: string) {
    setSocials((prev) => prev.map((s) => (s.id === id ? { ...s, url } : s)));
  }

  function handleAddBlock(input: AddBlockInput) {
    const trimmedTitle = input.title.trim();
    if (!trimmedTitle) return;

    const trimmedUrl = input.url?.trim() || undefined;
    const trimmedPrice = input.price?.trim() || undefined;
    const defaultSubtitleMap: Record<EditorBlock['type'], string> = {
      link: trimmedUrl ? trimmedUrl.replace(/^https?:\/\//, '') : 'Standard URL block',
      product_card: trimmedPrice ? `${trimmedPrice} · External checkout` : 'External checkout link',
      header: 'Section header',
    };

    setBlocks((prev) => [
      ...prev,
      {
        id: `block-${Date.now()}`,
        type: input.type,
        kind: input.kind,
        category: input.category,
        layout: input.layout ?? 'classic',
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
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  }

  function duplicateBlock(id: string) {
    setBlocks((prev) => {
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
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, enabled: !b.enabled } : b)));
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
    setBlocks((prev) => {
      const next = [...prev];
      const [item] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, item);
      return next;
    });
  }

  function removeBlock(id: string) {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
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
    setSocials((prev) => {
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
