"use client";

import Link from "next/link";
import { ExternalLink, SlidersHorizontal } from "lucide-react";
import { SettingsSection } from "../shared/SettingsSection";
import { SettingsRow } from "../shared/SettingsRow";

interface ProfileIdentityFormProps {
  displayName: string;
  username: string;
  bio: string;
  avatarUrl: string | null;
}

export function ProfileIdentityForm({
  displayName,
  username,
  bio,
  avatarUrl,
}: ProfileIdentityFormProps) {
  return (
    <SettingsSection
      title="Public Profile"
      description="Your public display name, handle, bio, and avatar are managed live in Page Studio."
      action={
        <Link
          href="/dashboard/editor?tab=header"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#161514] dark:bg-white px-3.5 py-2 text-xs font-semibold text-white dark:text-[#161514] transition-colors hover:bg-rose-600 dark:hover:bg-rose-500 dark:hover:text-white"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Edit in Studio</span>
        </Link>
      }
    >
      <SettingsRow
        label="Creator"
        description="Shown at the top of your CrowdUp page."
      >
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-surface-panel ring-1 ring-border-subtle">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt={displayName}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-text-muted">
                {displayName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">
              {displayName}
            </p>
            <p className="font-mono text-xs text-text-muted truncate">
              @{username || "yourname"}
            </p>
          </div>
        </div>
      </SettingsRow>

      <SettingsRow
        label="Public URL"
        description="Share this link in your social bios."
      >
        {username ? (
          <Link
            href={`/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-text-primary hover:text-brand"
          >
            <span>crowdup.bio/{username}</span>
            <ExternalLink className="w-3.5 h-3.5 text-text-muted" />
          </Link>
        ) : (
          <span className="font-mono text-xs text-text-muted">Not set</span>
        )}
      </SettingsRow>

      {bio.trim() && (
        <SettingsRow label="Bio" stacked>
          <p className="text-xs text-text-secondary leading-relaxed">{bio}</p>
        </SettingsRow>
      )}
    </SettingsSection>
  );
}
