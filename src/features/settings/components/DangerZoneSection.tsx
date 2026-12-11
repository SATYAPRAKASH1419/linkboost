"use client";

import { useState } from "react";
import Link from "next/link";
import { SettingsSection } from "./SettingsPrimitives";
import { downloadBlob } from "@/lib/format";

export function DangerZoneSection() {
  const [showConfirm, setShowConfirm] = useState(false);

  function handleExportData() {
    const dump: Record<string, unknown> = {
      exportedAt: new Date().toISOString(),
      storage: {},
    };
    try {
      const storageDump: Record<string, unknown> = {};
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith("crowdup:")) {
          const val = window.localStorage.getItem(key);
          try {
            storageDump[key] = val ? JSON.parse(val) : null;
          } catch {
            storageDump[key] = val;
          }
        }
      }
      dump.storage = storageDump;
    } catch {
      // Storage unavailable
    }

    const blob = new Blob([JSON.stringify(dump, null, 2)], {
      type: "application/json;charset=utf-8;",
    });
    downloadBlob(blob, "crowdup-workspace-export.json");
  }

  return (
    <SettingsSection
      title="Data & Privacy"
      description="Export your workspace configuration or request account deletion."
    >
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div>
          <p className="text-sm font-medium text-text-primary">
            Export workspace data
          </p>
          <p className="mt-0.5 text-xs text-text-muted">
            Download a JSON backup of your Studio configuration and preferences.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportData}
          className="rounded-lg border border-border-default bg-surface-card px-4 py-2 text-xs font-medium text-text-primary transition-colors hover:bg-surface-panel cursor-pointer"
        >
          Export JSON
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div>
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
            Delete account
          </p>
          <p className="mt-0.5 text-xs text-text-muted">
            Permanently removes your page, leads, and all data. Irreversible.
          </p>
        </div>
        {!showConfirm ? (
          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 transition-colors hover:bg-rose-500/20 cursor-pointer"
          >
            Delete account
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowConfirm(false)}
              className="rounded-lg border border-border-default bg-surface-card px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-panel cursor-pointer"
            >
              Cancel
            </button>
            <Link
              href="/contact?topic=delete-account"
              className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-700"
            >
              Request deletion ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢
            </Link>
          </div>
        )}
      </div>
    </SettingsSection>
  );
}
