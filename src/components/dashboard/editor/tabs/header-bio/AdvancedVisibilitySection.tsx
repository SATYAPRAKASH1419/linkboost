'use client';

import { useState } from 'react';
import { ToggleSwitch } from './HeaderBioWireframes';

interface AdvancedVisibilitySectionProps {
  showHeader: boolean;
  showAvatar: boolean;
  showDisplayName: boolean;
  showBio: boolean;
  showDetails: boolean;
  onShowHeaderChange: (show: boolean) => void;
  onShowAvatarChange: (show: boolean) => void;
  onShowDisplayNameChange: (show: boolean) => void;
  onShowBioChange: (show: boolean) => void;
  onShowDetailsChange: (show: boolean) => void;
  onResetAppearance: () => void;
}

export function AdvancedVisibilitySection({
  showHeader,
  showAvatar,
  showDisplayName,
  showBio,
  showDetails,
  onShowHeaderChange,
  onShowAvatarChange,
  onShowDisplayNameChange,
  onShowBioChange,
  onShowDetailsChange,
  onResetAppearance,
}: AdvancedVisibilitySectionProps) {
  const [visibilityOpen, setVisibilityOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface-card overflow-hidden">
      <button
        type="button"
        aria-expanded={visibilityOpen}
        onClick={() => setVisibilityOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-surface-panel/40 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-text-subtle">05</span>
          <span className="text-sm font-semibold text-text-primary">Advanced Visibility</span>
          {!showHeader && (
            <span className="rounded-full bg-surface-panel border border-border-subtle px-2 py-0.5 text-[10px] font-medium text-text-muted">
              Header hidden
            </span>
          )}
        </div>
        <svg
          className={`w-4 h-4 text-text-muted transition-transform ${visibilityOpen ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {visibilityOpen && (
        <div className="border-t border-border-subtle px-4 py-4 space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-panel/40 px-3.5 py-2.5">
            <div>
              <p className="text-xs font-medium text-text-primary">Show profile header</p>
              <p className="text-[11px] text-text-muted">
                Hides the entire header while keeping your social icons, links, and saved data intact.
              </p>
            </div>
            <ToggleSwitch
              checked={showHeader}
              label="Show profile header"
              onChange={onShowHeaderChange}
            />
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle px-3 py-2">
              <span className="text-xs font-medium text-text-secondary">Show profile photo</span>
              <ToggleSwitch
                checked={showAvatar}
                label="Show profile photo"
                onChange={onShowAvatarChange}
              />
            </div>
            <div className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle px-3 py-2">
              <span className="text-xs font-medium text-text-secondary">Show display name</span>
              <ToggleSwitch
                checked={showDisplayName}
                label="Show display name"
                onChange={onShowDisplayNameChange}
              />
            </div>
            <div className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle px-3 py-2">
              <span className="text-xs font-medium text-text-secondary">Show bio</span>
              <ToggleSwitch
                checked={showBio}
                label="Show bio"
                onChange={onShowBioChange}
              />
            </div>
            <div className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle px-3 py-2">
              <span className="text-xs font-medium text-text-secondary">Show additional details</span>
              <ToggleSwitch
                checked={showDetails}
                label="Show additional profile details"
                onChange={onShowDetailsChange}
              />
            </div>
          </div>

          <div className="border-t border-border-subtle pt-3">
            {!confirmReset ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-text-primary">Restore default header appearance</p>
                  <p className="text-[11px] text-text-muted">
                    Resets layout, avatar styling, and visibility defaults. Your name, bio, and photo are kept.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="h-8 rounded-lg border border-border-default bg-surface-panel px-3 text-xs font-medium text-text-primary hover:bg-surface-subtle transition-colors"
                >
                  Restore defaults
                </button>
              </div>
            ) : (
              <div
                role="alert"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-default bg-surface-panel/80 px-3.5 py-2.5 text-xs"
              >
                <p className="text-text-primary">
                  <span className="font-semibold">Restore default appearance?</span> Visual header settings will reset; your name, bio, photo, and links are preserved.
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="h-7 rounded-lg px-2.5 font-medium text-text-muted hover:bg-surface-card hover:text-text-primary"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAppearance();
                      setConfirmReset(false);
                    }}
                    className="h-7 rounded-lg bg-ink px-3 font-semibold text-white hover:bg-ink-soft"
                  >
                    Confirm restore
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
