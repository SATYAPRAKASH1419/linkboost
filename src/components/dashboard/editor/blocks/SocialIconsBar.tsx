'use client';

import { useState } from 'react';
import type { SocialLinkItem, SocialPlatform } from '../types';

interface SocialIconsBarProps {
  socials: SocialLinkItem[];
  onToggleSocial: (id: SocialPlatform) => void;
  onUpdateSocialUrl: (id: SocialPlatform, url: string) => void;
}

function SocialGlyph({ id }: { id: SocialPlatform }) {
  if (id === 'instagram') {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M9 7l8 5-8 5z" />
      </svg>
    );
  }
  if (id === 'x') {
    return (
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M4 4l16 16M20 4L4 20" />
      </svg>
    );
  }
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

export function SocialIconsBar({
  socials,
  onToggleSocial,
  onUpdateSocialUrl,
}: SocialIconsBarProps) {
  const [editingId, setEditingId] = useState<SocialPlatform | null>(null);
  const editingItem = socials.find((s) => s.id === editingId);

  return (
    <div className="border-b border-border-subtle pb-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-text-muted">
          Social icons
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {socials.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setEditingId(isEditing ? null : item.id)}
                aria-expanded={isEditing}
                aria-label={`${item.label} social link`}
                title={item.label}
                className={`relative inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  isEditing
                    ? 'border-ink bg-ink text-white'
                    : item.enabled
                      ? 'border-border-default bg-surface-card text-text-primary hover:border-ink/50'
                      : 'border-dashed border-border-default bg-transparent text-text-muted hover:text-text-primary'
                }`}
              >
                <SocialGlyph id={item.id} />
                <span className="hidden sm:inline">{item.label}</span>
                {item.enabled && !isEditing && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {editingItem && (
        <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-2">
          <input
            type="url"
            value={editingItem.url}
            onChange={(e) => onUpdateSocialUrl(editingItem.id, e.target.value)}
            placeholder={`https://${editingItem.id === 'website' ? 'yoursite.com' : `${editingItem.id}.com/username`}`}
            aria-label={`${editingItem.label} URL`}
            className="h-8 min-w-[180px] flex-1 rounded-lg border border-border-default bg-surface-card px-2.5 text-xs text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
          />
          <button
            type="button"
            role="switch"
            aria-checked={editingItem.enabled}
            aria-label={`Show ${editingItem.label} icon`}
            onClick={() => onToggleSocial(editingItem.id)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
              editingItem.enabled
                ? 'border-ink bg-ink text-white'
                : 'border-border-default bg-surface-card text-text-muted hover:text-text-primary'
            }`}
          >
            <span>{editingItem.enabled ? 'Visible' : 'Hidden'}</span>
          </button>
          <button
            type="button"
            onClick={() => setEditingId(null)}
            className="h-8 rounded-lg px-2 text-xs font-medium text-text-muted hover:text-text-primary"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}
