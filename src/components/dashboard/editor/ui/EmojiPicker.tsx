"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { EmojiStyle, Theme, type EmojiClickData } from "emoji-picker-react";
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
} from "@/lib/theme/themeStore";

const ReactEmojiPicker = dynamic(() => import("emoji-picker-react"), {
  ssr: false,
  loading: () => (
    <div className="h-[360px] w-full flex items-center justify-center text-xs text-stone-400">
      Loading emojis…
    </div>
  ),
});

interface EmojiPickerProps {
  disabled?: boolean;
  onSelect: (emoji: string) => void;
  onClose?: () => void;
}

export function EmojiPicker({ disabled = false, onSelect }: EmojiPickerProps) {
  const appTheme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  function handleEmojiClick(emojiData: EmojiClickData) {
    if (disabled) return;
    onSelect(emojiData.emoji);
  }

  return (
    <div className="mt-2 rounded-2xl overflow-hidden border border-stone-200 dark:border-zinc-700 shadow-xl">
      <ReactEmojiPicker
        theme={appTheme === "dark" ? Theme.DARK : Theme.LIGHT}
        emojiStyle={EmojiStyle.NATIVE}
        onEmojiClick={handleEmojiClick}
        width="100%"
        height={360}
        lazyLoadEmojis
        searchPlaceholder="Search emoji…"
        previewConfig={{ showPreview: false }}
      />
    </div>
  );
}
