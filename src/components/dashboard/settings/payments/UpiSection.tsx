"use client";

import { useState } from "react";
import { SettingsSection } from "../shared/SettingsSection";
import { SettingsRow } from "../shared/SettingsRow";

export function UpiSection() {
  const [upiId, setUpiId] = useState("");
  const isValid = /^[\w.\-_+]+@[\w]+$/.test(upiId);

  return (
    <SettingsSection
      title="UPI (Primary payout)"
      description="Your buyers pay directly to your UPI ID. Zero platform commission."
    >
      <SettingsRow
        label="UPI ID"
        description="e.g. yourname@upi · shown on your checkout page"
        stacked
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value.trim())}
            placeholder="yourname@upi"
            className="flex-1 rounded-lg border border-border-default bg-surface-panel px-3 py-2 font-mono text-sm text-text-primary placeholder:text-text-subtle focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
          <button
            type="button"
            disabled={!isValid}
            className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            Save
          </button>
        </div>
        {upiId && !isValid && (
          <p className="mt-1 text-xs text-brand">
            Enter a valid UPI ID (e.g. name@okaxis)
          </p>
        )}
      </SettingsRow>
    </SettingsSection>
  );
}
