"use client";

import { useState, useSyncExternalStore, type RefObject } from "react";
import dynamic from "next/dynamic";
import { EmojiStyle, Theme, type EmojiClickData } from "emoji-picker-react";
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
} from "@/lib/themeStore";
import { BIO_TONE_STARTERS } from "@/features/editor/data/bioTemplates";
import type {
  AdditionalProfileDetails,
  AvatarShape,
  AvatarTransform,
  HeaderLayout,
} from "@/features/editor/types";
import { ToggleSwitch } from "@/features/editor/components/HeaderBioWireframes";

interface ProfileIdentitySectionProps {
  username: string;
  initial: string;
  displayName: string;
  bio: string;
  avatarUrl: string | null;
  avatarTransform: AvatarTransform;
  avatarShape: AvatarShape;
  headerLayout: HeaderLayout;
  showHandle: boolean;
  details: AdditionalProfileDetails;
  displayNameRef: RefObject<HTMLInputElement | null>;
  bioRef: RefObject<HTMLTextAreaElement | null>;
  onDisplayNameChange: (v: string) => void;
  onBioChange: (v: string) => void;
  onShowHandleChange: (show: boolean) => void;
  onDetailsChange: (patch: Partial<AdditionalProfileDetails>) => void;
  onOpenPhotoModal: () => void;
  onOpenAiModal: () => void;
}

export function ProfileIdentitySection({
  username,
  initial,
  displayName,
  bio,
  avatarUrl,
  avatarTransform,
  avatarShape,
  headerLayout,
  showHandle,
  details,
  displayNameRef,
  bioRef,
  onDisplayNameChange,
  onBioChange,
  onShowHandleChange,
  onDetailsChange,
  onOpenPhotoModal,
  onOpenAiModal,
}: ProfileIdentitySectionProps) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const displayNameWhitespaceOnly =
    displayName.length > 0 && displayName.trim().length === 0;

  function insertEmojiAtCursor(emoji: string) {
    const el = bioRef.current;
    if (!el) {
      if (bio.length + emoji.length <= 160) onBioChange(`${bio}${emoji}`);
      return;
    }
    const start = el.selectionStart ?? bio.length;
    const end = el.selectionEnd ?? bio.length;
    const next = `${bio.slice(0, start)}${emoji}${bio.slice(end)}`;
    if (next.length > 160) return;
    onBioChange(next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + emoji.length;
      el.setSelectionRange(pos, pos);
    });
  }

  return (
    <div className="space-y-4 pb-5 border-b border-stone-200/80 dark:border-zinc-800">
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        {/* Avatar + Pencil Crop Trigger */}
        <div className="flex items-center gap-3.5 sm:flex-col sm:items-center sm:gap-1.5">
          <button
            type="button"
            onClick={onOpenPhotoModal}
            aria-label="Edit or crop profile photo"
            className="relative shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink rounded-full"
          >
            <div
              className={`flex h-20 w-20 items-center justify-center overflow-hidden border border-border-default bg-ink text-2xl font-display text-white ${
                headerLayout === "framed" ||
                headerLayout === "gallery_frame" ||
                avatarShape === "rounded"
                  ? "rounded-2xl"
                  : avatarShape === "square"
                    ? "rounded-md"
                    : "rounded-full"
              }`}
            >
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt={displayName || "Profile"}
                  className="h-full w-full object-cover outline-1 -outline-offset-1 outline-black/10"
                  style={{
                    transform: `translate(${avatarTransform.offsetX}%, ${avatarTransform.offsetY}%) scale(${avatarTransform.zoom})`,
                    transformOrigin: "center",
                  }}
                />
              ) : (
                <span>{initial}</span>
              )}
            </div>

            <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border border-border-default bg-surface-card text-text-primary shadow-sm transition-transform group-hover:scale-105">
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </span>
          </button>

          <div className="sm:text-center">
            <p className="text-xs font-semibold text-text-primary sm:hidden">
              Profile photo
            </p>
            <p className="text-[11px] text-text-muted">400 Ã— 400 px</p>
          </div>
        </div>

        {/* Display Name & Bio */}
        <div className="min-w-0 flex-1 space-y-4">
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label
                htmlFor="header-display-name"
                className="text-xs font-medium text-text-secondary"
              >
                Display name
              </label>
              <span
                className="font-mono text-[11px] text-text-subtle"
                aria-label={`${displayName.length} of 30 characters`}
              >
                {displayName.length}/30
              </span>
            </div>
            <input
              ref={displayNameRef}
              id="header-display-name"
              type="text"
              maxLength={30}
              value={displayName}
              onChange={(e) => onDisplayNameChange(e.target.value)}
              onBlur={() => {
                if (displayName !== displayName.trim()) {
                  onDisplayNameChange(displayName.trim());
                }
              }}
              placeholder="Your Name or Brand"
              aria-invalid={displayNameWhitespaceOnly}
              aria-describedby="header-display-name-hint"
              className={`w-full h-10 rounded-xl border bg-surface-panel/40 px-3 text-sm font-medium text-text-primary focus:bg-surface-card focus:outline-none transition-colors ${
                displayNameWhitespaceOnly
                  ? "border-brand focus:border-brand"
                  : "border-border-default focus:border-ink"
              }`}
            />
            <p
              id="header-display-name-hint"
              className={`mt-1 text-[11px] ${
                displayNameWhitespaceOnly ? "text-brand" : "text-text-muted"
              }`}
            >
              {displayNameWhitespaceOnly
                ? "Display name cannot be only spaces."
                : "Your name or brand name visitors will recognize."}
            </p>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label
                htmlFor="header-bio"
                className="text-xs font-medium text-text-secondary"
              >
                Bio
              </label>
              <span
                className={`font-mono text-[11px] ${
                  bio.length >= 145
                    ? "text-amber-700 font-semibold"
                    : "text-text-subtle"
                }`}
                aria-label={`${bio.length} of 160 characters`}
              >
                {bio.length}/160
              </span>
            </div>
            <textarea
              ref={bioRef}
              id="header-bio"
              rows={3}
              maxLength={160}
              value={bio}
              onChange={(e) => onBioChange(e.target.value)}
              placeholder="e.g. Product designer sharing UI kits, teardowns & weekly notes."
              aria-describedby="header-bio-hint"
              className="w-full rounded-xl border border-border-default bg-surface-panel/40 p-3 text-sm text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none resize-y transition-colors"
            />
            <p
              id="header-bio-hint"
              className="mt-1 text-[11px] text-text-muted"
            >
              Tell visitors who you are, what you do, and how you can help them.
            </p>

            {/* Guided Bio Actions */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenAiModal}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-default bg-surface-panel px-2.5 text-xs font-semibold text-text-primary hover:bg-surface-subtle transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 text-brand"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                </svg>
                <span>Generate bio with AI</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const idx = BIO_TONE_STARTERS.indexOf(bio);
                  const next =
                    BIO_TONE_STARTERS[(idx + 1) % BIO_TONE_STARTERS.length];
                  onBioChange(next);
                }}
                className="inline-flex h-8 items-center rounded-lg border border-border-subtle bg-surface-card px-2.5 text-xs font-medium text-text-secondary hover:border-border-default hover:text-text-primary transition-colors cursor-pointer"
              >
                <span>Try another tone</span>
              </button>

              <button
                type="button"
                onClick={() => setShowEmojiPicker((v) => !v)}
                aria-expanded={showEmojiPicker}
                className="inline-flex h-8 items-center rounded-lg border border-border-subtle bg-surface-card px-2.5 text-xs font-medium text-text-secondary hover:border-border-default hover:text-text-primary transition-colors"
              >
                <span>Add emoji</span>
              </button>
            </div>

            {showEmojiPicker && (
              <EmojiPicker
                disabled={bio.length >= 160}
                onSelect={insertEmojiAtCursor}
                onClose={() => setShowEmojiPicker(false)}
              />
            )}
          </div>
        </div>
      </div>

      {/* Role & Website Label */}
      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <div>
          <label
            htmlFor="identity-role-input"
            className="block text-xs font-medium text-stone-700 dark:text-zinc-300 mb-1.5"
          >
            Role
          </label>
          <input
            id="identity-role-input"
            type="text"
            value={details.designation}
            onChange={(e) =>
              onDetailsChange({
                designation: e.target.value,
                showDesignation: Boolean(e.target.value.trim()),
              })
            }
            placeholder="Creative Director"
            className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-rose-600"
          />
        </div>
        <div>
          <label
            htmlFor="identity-website-input"
            className="block text-xs font-medium text-stone-700 dark:text-zinc-300 mb-1.5"
          >
            Website label
          </label>
          <input
            id="identity-website-input"
            type="text"
            value={details.website}
            onChange={(e) =>
              onDetailsChange({
                website: e.target.value,
                showWebsite: Boolean(e.target.value.trim()),
              })
            }
            placeholder="studio.com"
            className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-rose-600"
          />
        </div>
      </div>

      {/* Public Handle Display */}
      <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-3">
        <div>
          <p className="text-xs font-medium text-text-primary">
            Show public handle{" "}
            <span className="rounded-md bg-surface-panel px-1.5 py-0.5 font-mono text-[11px] text-text-secondary">
              @{username || "username"}
            </span>
          </p>
          <p className="text-[11px] text-text-muted mt-0.5">
            Appears right below your display name on your public page.
          </p>
        </div>
        <ToggleSwitch
          checked={showHandle}
          label="Show username handle"
          onChange={onShowHandleChange}
        />
      </div>
    </div>
  );
}

const ReactEmojiPicker = dynamic(() => import("emoji-picker-react"), {
  ssr: false,
  loading: () => (
    <div className="h-[360px] w-full flex items-center justify-center text-xs text-stone-400">
      Loading emojis…
    </div>
  ),
});

function EmojiPicker({
  disabled = false,
  onSelect,
}: {
  disabled?: boolean;
  onSelect: (emoji: string) => void;
  onClose?: () => void;
}) {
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
