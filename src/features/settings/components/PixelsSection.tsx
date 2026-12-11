"use client";

import { useState } from "react";
import { SettingsSection } from "./SettingsPrimitives";
import { SettingsRow } from "./SettingsPrimitives";

interface Pixel {
  id: string;
  label: string;
  description: string;
  placeholder: string;
  pattern: RegExp;
  hint: string;
}

const PIXELS: Pixel[] = [
  {
    id: "meta",
    label: "Meta Pixel",
    description:
      "Fires on your public profile page load. Used for Facebook / Instagram retargeting.",
    placeholder: "1234567890123456",
    pattern: /^\d{15,16}$/,
    hint: "15Ã¢â‚¬â€œ16 digit Pixel ID",
  },
  {
    id: "ga4",
    label: "Google Analytics",
    description:
      "GA4 Measurement ID. Tracks pageviews and events on your profile.",
    placeholder: "G-XXXXXXXXXX",
    pattern: /^G-[A-Z0-9]{6,12}$/,
    hint: "Starts with G-",
  },
];

export function PixelsSection() {
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(PIXELS.map((p) => [p.id, ""])),
  );

  function set(id: string, val: string) {
    setValues((prev) => ({ ...prev, [id]: val }));
  }

  function isValid(p: Pixel) {
    return values[p.id] === "" || p.pattern.test(values[p.id]);
  }

  return (
    <SettingsSection
      title="Analytics Pixels"
      description="Scripts injected into your public profile page only. No tracking on the dashboard."
    >
      {PIXELS.map((p) => (
        <SettingsRow
          key={p.id}
          label={p.label}
          description={p.description}
          stacked
        >
          <input
            type="text"
            value={values[p.id]}
            onChange={(e) => set(p.id, e.target.value.trim())}
            placeholder={p.placeholder}
            className="w-full rounded-lg border border-border-default bg-surface-panel px-3 py-2 font-mono text-sm text-text-primary placeholder:text-text-subtle focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
          {values[p.id] && !isValid(p) && (
            <p className="mt-1 text-xs text-brand">{p.hint}</p>
          )}
        </SettingsRow>
      ))}
      <div className="flex justify-end px-6 py-4">
        <button
          type="button"
          className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Save pixels
        </button>
      </div>
    </SettingsSection>
  );
}
