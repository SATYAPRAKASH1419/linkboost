'use client';

import { useState } from 'react';
import { SettingsSection } from '../shared/SettingsSection';

export function DangerZoneSection() {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <SettingsSection
      title="Data & Privacy"
      description="Export your data or permanently delete your LinkBoost account."
    >
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div>
          <p className="text-sm font-medium text-text-primary">
            Export account data
          </p>
          <p className="mt-0.5 text-xs text-text-muted">
            Download a JSON file of your profile, leads, and blocks.
          </p>
        </div>
        <button
          type="button"
          className="rounded-lg border border-border-default bg-surface-card px-4 py-2 text-xs font-medium text-text-primary transition-colors hover:bg-surface-panel"
        >
          Export data
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div>
          <p className="text-sm font-medium text-brand">Delete account</p>
          <p className="mt-0.5 text-xs text-text-muted">
            Permanently removes your page, leads, and all data. Irreversible.
          </p>
        </div>
        {!showConfirm ? (
          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-xs font-medium text-brand transition-colors hover:bg-red-100"
          >
            Delete account
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <p className="text-xs text-text-muted">Are you sure?</p>
            <button
              type="button"
              onClick={() => setShowConfirm(false)}
              className="rounded-lg border border-border-default bg-surface-card px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-panel"
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Yes, delete
            </button>
          </div>
        )}
      </div>
    </SettingsSection>
  );
}
