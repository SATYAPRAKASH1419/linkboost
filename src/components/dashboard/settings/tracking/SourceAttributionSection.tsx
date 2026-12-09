"use client";

import { useState } from "react";
import { SettingsSection } from "../shared/SettingsSection";
import { SettingsRow } from "../shared/SettingsRow";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";
import { SITE_DOMAIN } from "@/lib/constants/site";

export function SourceAttributionSection() {
  const [srcTag, setSrcTag] = useState("");
  const [autoUtm, setAutoUtm] = useState(false);

  return (
    <SettingsSection
      title="Source Attribution"
      description="Track where your audience comes from via URL parameters."
    >
      <SettingsRow
        label="Default ?src= tag"
        description="Pre-filled source label for all visits to your page. Shows in Audience > Lead Directory under 'Added from'."
        stacked
      >
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-text-muted">?src=</span>
          <input
            type="text"
            value={srcTag}
            onChange={(e) =>
              setSrcTag(e.target.value.replace(/\s+/g, "-").toLowerCase())
            }
            placeholder="instagram-bio"
            maxLength={40}
            className="flex-1 rounded-lg border border-border-default bg-surface-panel px-3 py-2 font-mono text-sm text-text-primary placeholder:text-text-subtle focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
        </div>
        {srcTag && (
          <p className="mt-1 font-mono text-xs text-text-muted">
            Preview: {SITE_DOMAIN}/handle?src={srcTag}
          </p>
        )}
      </SettingsRow>

      <SettingsRow
        label="Auto-append UTM parameters"
        description="Adds ?utm_source=crowdup&utm_medium=bio to outbound links on your page."
      >
        <ToggleSwitch
          checked={autoUtm}
          onChange={setAutoUtm}
          ariaLabel="Auto-append UTM parameters"
        />
      </SettingsRow>

      <div className="flex justify-end px-6 py-4">
        <button
          type="button"
          className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Save
        </button>
      </div>
    </SettingsSection>
  );
}
