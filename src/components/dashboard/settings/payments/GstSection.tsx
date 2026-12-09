"use client";

import { useState } from "react";
import { SettingsSection } from "../shared/SettingsSection";
import { SettingsRow } from "../shared/SettingsRow";

export function GstSection() {
  const [gstin, setGstin] = useState("");
  const [bizName, setBizName] = useState("");

  const gstinValid =
    gstin === "" ||
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstin);

  return (
    <SettingsSection
      title="GST Details"
      description="Optional. Used for your own tax records when issuing invoices to buyers."
    >
      <SettingsRow
        label="GSTIN"
        description="15-character GST Identification Number (e.g. 07AABCU9603R1ZP)"
        stacked
      >
        <input
          type="text"
          value={gstin}
          onChange={(e) => setGstin(e.target.value.toUpperCase().trim())}
          maxLength={15}
          placeholder="07AABCU9603R1ZP"
          className="w-full rounded-lg border border-border-default bg-surface-panel px-3 py-2 font-mono text-sm uppercase text-text-primary placeholder:normal-case placeholder:text-text-subtle focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />
        {gstin && !gstinValid && (
          <p className="mt-1 text-xs text-brand">
            Enter a valid 15-character GSTIN
          </p>
        )}
      </SettingsRow>

      <SettingsRow
        label="Registered business name"
        description="As per your GST certificate (optional)"
        stacked
      >
        <input
          type="text"
          value={bizName}
          onChange={(e) => setBizName(e.target.value)}
          placeholder="Name as per GST registration"
          className="w-full rounded-lg border border-border-default bg-surface-panel px-3 py-2 text-sm text-text-primary placeholder:text-text-subtle focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />
      </SettingsRow>

      <div className="flex justify-end px-6 py-4">
        <button
          type="button"
          disabled={!gstinValid}
          className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-40"
        >
          Save GST details
        </button>
      </div>
    </SettingsSection>
  );
}
