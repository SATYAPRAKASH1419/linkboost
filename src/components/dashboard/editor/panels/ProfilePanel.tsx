// ─── Profile header sub-panel ─────────────────────────────────────────────────

import { useRef } from 'react';

interface ProfilePanelProps {
  displayName: string;
  bio: string;
  pageUrl: string;
  avatarUrl: string | null;
  onDisplayNameChange: (v: string) => void;
  onBioChange: (v: string) => void;
  onAvatarChange: (url: string | null) => void;
}

export function ProfilePanel({
  displayName,
  bio,
  pageUrl,
  avatarUrl,
  onDisplayNameChange,
  onBioChange,
  onAvatarChange,
}: ProfilePanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const initial = (displayName.trim().replace(/^@/, '')[0] || 'C').toUpperCase();

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAvatarChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-text-primary">Profile</h3>
        <p className="text-xs text-text-muted mt-0.5">
          Update your profile photo, name, and bio shown at the top of your page.
        </p>
      </div>

      {/* Profile image */}
      <div className="flex items-center gap-4 rounded-xl border border-border-subtle bg-surface-panel/40 p-3.5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-default bg-ink text-xl font-display text-white">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={displayName || 'Profile'}
              className="h-full w-full object-cover"
            />
          ) : (
            <span>{initial}</span>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div>
            <p className="text-xs font-semibold text-text-primary">Profile image</p>
            <p className="text-[11px] text-text-muted">
              JPG, PNG or WebP · Square works best
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Upload profile image"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="h-8 rounded-lg bg-ink px-3 text-xs font-semibold text-white hover:bg-ink-soft transition-colors"
            >
              {avatarUrl ? 'Change image' : 'Pick an image'}
            </button>
            {avatarUrl && (
              <button
                type="button"
                onClick={() => onAvatarChange(null)}
                className="h-8 rounded-lg border border-border-subtle px-3 text-xs font-medium text-text-secondary hover:border-border-default hover:text-brand transition-colors"
              >
                Remove
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="editor-display-name"
            className="block text-xs font-semibold text-text-secondary mb-1.5"
          >
            Display name
          </label>
          <input
            id="editor-display-name"
            type="text"
            maxLength={28}
            value={displayName}
            onChange={(e) => onDisplayNameChange(e.target.value)}
            placeholder="Your Name"
            className="w-full h-10 rounded-lg border border-border-default bg-surface-card px-3 text-sm text-text-primary focus:border-ink focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="editor-bio"
            className="block text-xs font-semibold text-text-secondary mb-1.5"
          >
            Bio
          </label>
          <textarea
            id="editor-bio"
            rows={3}
            maxLength={120}
            value={bio}
            onChange={(e) => onBioChange(e.target.value)}
            placeholder="Tell visitors what you create or offer..."
            className="w-full rounded-lg border border-border-default bg-surface-card p-3 text-sm text-text-primary focus:border-ink focus:outline-none resize-none"
          />
          <p className="mt-1 text-right text-[11px] text-text-subtle">
            {bio.length}/120
          </p>
        </div>

        <div>
          <label
            htmlFor="editor-page-url"
            className="block text-xs font-semibold text-text-secondary mb-1.5"
          >
            Page URL
          </label>
          <input
            id="editor-page-url"
            type="text"
            value={pageUrl}
            readOnly
            className="w-full h-10 rounded-lg border border-border-subtle bg-surface-panel px-3 font-mono text-xs text-text-muted focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
