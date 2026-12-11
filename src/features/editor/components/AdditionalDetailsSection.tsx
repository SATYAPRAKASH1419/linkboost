"use client";

import { useState, type RefObject } from "react";
import { ChevronDown } from "lucide-react";
import type { AdditionalProfileDetails } from "@/features/editor/types";
import {
  BADGE_LABELS,
  PRONOUN_SUGGESTIONS,
} from "@/features/editor/data/headerBioConstants";
import {
  HiddenFieldPrompt,
  ToggleSwitch,
} from "@/features/editor/components/HeaderBioWireframes";

interface AdditionalDetailsSectionProps {
  details: AdditionalProfileDetails;
  open: boolean;
  onToggleOpen: () => void;
  sectionRef: RefObject<HTMLDivElement | null>;
  onDetailsChange: (patch: Partial<AdditionalProfileDetails>) => void;
}

export function AdditionalDetailsSection({
  details,
  open,
  onToggleOpen,
  sectionRef,
  onDetailsChange,
}: AdditionalDetailsSectionProps) {
  const [personalGroupOpen, setPersonalGroupOpen] = useState(false);
  const [badgeGroupOpen, setBadgeGroupOpen] = useState(false);

  const activeDetailsCount = [
    details.showCompany && details.company.trim(),
    details.showLocation && details.location.trim(),
    details.showPronouns && details.pronouns.trim(),
    details.badgeEnabled,
  ].filter(Boolean).length;

  return (
    <div
      ref={sectionRef}
      className="pb-5 border-b border-stone-200/80 dark:border-zinc-800"
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggleOpen}
        className="flex w-full items-center justify-between gap-3 py-1 text-left cursor-pointer group"
      >
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-stone-800 dark:text-zinc-200 group-hover:text-rose-600 transition-colors">
            Additional details
          </span>
          {activeDetailsCount > 0 && (
            <span className="rounded-full bg-stone-100 dark:bg-zinc-900 px-2 py-0.5 text-[10px] font-mono-tabular font-medium text-stone-600 dark:text-zinc-400">
              {activeDetailsCount} visible
            </span>
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-stone-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="pt-4 space-y-5">
          {/* Company */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="detail-company"
                  className="text-xs font-medium text-stone-700 dark:text-zinc-300"
                >
                  Company / Brand name
                </label>
                <ToggleSwitch
                  checked={details.showCompany}
                  label="Show company or brand name on profile"
                  onChange={(v) => onDetailsChange({ showCompany: v })}
                />
              </div>
              <input
                id="detail-company"
                type="text"
                maxLength={40}
                value={details.company}
                onChange={(e) => onDetailsChange({ company: e.target.value })}
                placeholder="Your company or brand name"
                className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-rose-600"
              />
              <HiddenFieldPrompt
                value={details.company}
                visible={details.showCompany}
                onEnable={() => onDetailsChange({ showCompany: true })}
              />
            </div>
          </div>

          {/* Personal Details (Location & Pronouns) */}
          <div className="pt-4 border-t border-stone-200/70 dark:border-zinc-800/80">
            <button
              type="button"
              aria-expanded={personalGroupOpen}
              onClick={() => setPersonalGroupOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-2 py-1 text-left cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-stone-800 dark:text-zinc-200">
                  Location &amp; Pronouns
                </span>
                {(details.location.trim() || details.pronouns.trim()) && (
                  <span className="text-[11px] text-stone-500 dark:text-zinc-400">
                    Configured
                  </span>
                )}
              </div>
              <ChevronDown
                className={`w-3.5 h-3.5 text-stone-400 transition-transform ${
                  personalGroupOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {personalGroupOpen && (
              <div className="pt-3 grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="detail-location"
                      className="text-xs font-medium text-stone-700 dark:text-zinc-300"
                    >
                      Location
                    </label>
                    <ToggleSwitch
                      checked={details.showLocation}
                      label="Show location on profile"
                      onChange={(v) => onDetailsChange({ showLocation: v })}
                    />
                  </div>
                  <input
                    id="detail-location"
                    type="text"
                    maxLength={40}
                    value={details.location}
                    onChange={(e) =>
                      onDetailsChange({ location: e.target.value })
                    }
                    placeholder="e.g. Bengaluru, India"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-rose-600"
                  />
                  <HiddenFieldPrompt
                    value={details.location}
                    visible={details.showLocation}
                    onEnable={() => onDetailsChange({ showLocation: true })}
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="detail-pronouns"
                      className="text-xs font-medium text-stone-700 dark:text-zinc-300"
                    >
                      Pronouns
                    </label>
                    <ToggleSwitch
                      checked={details.showPronouns}
                      label="Show pronouns on profile"
                      onChange={(v) => onDetailsChange({ showPronouns: v })}
                    />
                  </div>
                  <input
                    id="detail-pronouns"
                    type="text"
                    maxLength={24}
                    value={details.pronouns}
                    onChange={(e) =>
                      onDetailsChange({ pronouns: e.target.value })
                    }
                    placeholder="e.g. They/Them"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-rose-600"
                  />
                  <div className="flex flex-wrap gap-1">
                    {PRONOUN_SUGGESTIONS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => onDetailsChange({ pronouns: p })}
                        className={`rounded-lg px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                          details.pronouns === p
                            ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
                            : "bg-stone-100 dark:bg-zinc-900 text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <HiddenFieldPrompt
                    value={details.pronouns}
                    visible={details.showPronouns}
                    onEnable={() => onDetailsChange({ showPronouns: true })}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Profile Badge */}
          <div className="pt-4 border-t border-stone-200/70 dark:border-zinc-800/80">
            <button
              type="button"
              aria-expanded={badgeGroupOpen}
              onClick={() => setBadgeGroupOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-2 py-1 text-left cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-stone-800 dark:text-zinc-200">
                  Profile badge
                </span>
                {details.badgeEnabled && (
                  <span className="text-[11px] font-medium text-rose-600">
                    {details.badgeLabel}
                  </span>
                )}
              </div>
              <ChevronDown
                className={`w-3.5 h-3.5 text-stone-400 transition-transform ${
                  badgeGroupOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {badgeGroupOpen && (
              <div className="pt-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-stone-800 dark:text-zinc-200">
                      Show descriptive badge
                    </p>
                    <p className="text-[11px] text-stone-500 dark:text-zinc-400">
                      Subtle label near your display name
                    </p>
                  </div>
                  <ToggleSwitch
                    checked={details.badgeEnabled}
                    label="Enable profile badge"
                    onChange={(v) => onDetailsChange({ badgeEnabled: v })}
                  />
                </div>

                {details.badgeEnabled && (
                  <div
                    className="flex flex-wrap gap-1.5"
                    role="radiogroup"
                    aria-label="Profile badge label"
                  >
                    {BADGE_LABELS.map((label) => {
                      const active = details.badgeLabel === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => onDetailsChange({ badgeLabel: label })}
                          className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
                              : "bg-stone-100 dark:bg-zinc-900 text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
