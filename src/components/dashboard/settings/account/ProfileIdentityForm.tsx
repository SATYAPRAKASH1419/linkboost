'use client';

import { useState } from 'react';
import { SettingsSection } from '../shared/SettingsSection';
import { SettingsRow } from '../shared/SettingsRow';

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
  const [name, setName] = useState(displayName);
  const [bioText, setBioText] = useState(bio);

  return (
    <SettingsSection
      title="Profile Identity"
      description="Your public display name, handle, bio, and avatar."
    >
      {/* Avatar */}
      <SettingsRow label="Avatar" description="JPG or PNG, max 2 MB.">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 overflow-hidden rounded-full bg-surface-panel ring-1 ring-border-subtle">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt="Avatar"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-text-muted">
                {displayName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <button
            type="button"
            className="rounded-lg border border-border-default bg-surface-card px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-panel"
          >
            Change
          </button>
        </div>
      </SettingsRow>

      {/* Display name */}
      <SettingsRow label="Display name" stacked>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          className="w-full rounded-lg border border-border-default bg-surface-panel px-3 py-2 text-sm text-text-primary placeholder:text-text-subtle focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />
      </SettingsRow>

      {/* Handle */}
      <SettingsRow
        label="Username handle"
        description="Your public URL slug. Contact support to change it."
      >
        <span className="font-mono text-xs text-text-muted">@{username}</span>
      </SettingsRow>

      {/* Bio */}
      <SettingsRow label="Short bio" stacked>
        <textarea
          value={bioText}
          onChange={(e) => setBioText(e.target.value.slice(0, 160))}
          rows={3}
          className="w-full resize-none rounded-lg border border-border-default bg-surface-panel px-3 py-2 text-sm text-text-primary placeholder:text-text-subtle focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          placeholder="Tell visitors what you do…"
        />
        <p className="mt-1 text-right text-xs text-text-subtle">
          {bioText.length}/160
        </p>
      </SettingsRow>

      {/* Save */}
      <div className="flex justify-end px-6 py-4">
        <button
          type="button"
          className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Save changes
        </button>
      </div>
    </SettingsSection>
  );
}
