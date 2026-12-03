'use client';

import { useState, type RefObject } from 'react';
import type { AdditionalProfileDetails } from '../../types';
import {
  BADGE_LABELS,
  CATEGORY_SUGGESTIONS,
  DESIGNATION_SUGGESTIONS,
  isValidWebsiteUrl,
  PRONOUN_SUGGESTIONS,
} from './headerBioConstants';
import { HiddenFieldPrompt, ToggleSwitch } from './HeaderBioWireframes';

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
  const [onlineGroupOpen, setOnlineGroupOpen] = useState(false);
  const [badgeGroupOpen, setBadgeGroupOpen] = useState(false);

  const websiteValid = isValidWebsiteUrl(details.website);

  const activeDetailsCount = [
    details.showCategory && details.category.trim(),
    details.showDesignation && details.designation.trim(),
    details.showCompany && details.company.trim(),
    details.showLocation && details.location.trim(),
    details.showWebsite && details.website.trim() && websiteValid,
    details.showPronouns && details.pronouns.trim(),
    details.badgeEnabled,
  ].filter(Boolean).length;

  return (
    <div
      ref={sectionRef}
      className="rounded-2xl border border-border-subtle bg-surface-card overflow-hidden"
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggleOpen}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-surface-panel/40 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-text-subtle">02</span>
          <span className="text-sm font-semibold text-text-primary">Additional Profile Details</span>
          {activeDetailsCount > 0 && (
            <span className="rounded-full bg-surface-panel border border-border-subtle px-2 py-0.5 text-[10px] font-medium text-text-secondary">
              {activeDetailsCount} visible
            </span>
          )}
        </div>
        <svg
          className={`w-4 h-4 text-text-muted transition-transform ${open ? 'rotate-180' : ''}`}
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

      {open && (
        <div className="border-t border-border-subtle px-4 py-4 space-y-4">
          <p className="text-xs text-text-muted">
            Optional details help visitors understand who you are. Only enabled and completed fields appear on your public page.
          </p>

          {/* Subgroup 1: Professional Details */}
          <div className="rounded-xl border border-border-subtle bg-surface-panel/30 p-3.5 space-y-3.5">
            <p className="text-xs font-semibold text-text-primary">Professional details</p>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="detail-category" className="text-xs font-medium text-text-secondary">
                  Profession / Category
                </label>
                <ToggleSwitch
                  checked={details.showCategory}
                  label="Show profession category on profile"
                  onChange={(v) => onDetailsChange({ showCategory: v })}
                />
              </div>
              <input
                id="detail-category"
                type="text"
                maxLength={40}
                value={details.category}
                onChange={(e) => onDetailsChange({ category: e.target.value })}
                placeholder="Broad area, e.g. Design, Marketing, Education"
                className="w-full h-9 rounded-xl border border-border-default bg-surface-card px-3 text-xs text-text-primary focus:border-ink focus:outline-none"
              />
              <div className="flex flex-wrap gap-1">
                {CATEGORY_SUGGESTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onDetailsChange({ category: item })}
                    className="rounded-full border border-border-subtle bg-surface-card px-2.5 py-0.5 text-[11px] text-text-secondary hover:border-border-default hover:text-text-primary"
                  >
                    {item}
                  </button>
                ))}
              </div>
              <HiddenFieldPrompt
                value={details.category}
                visible={details.showCategory}
                onEnable={() => onDetailsChange({ showCategory: true })}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="detail-designation" className="text-xs font-medium text-text-secondary">
                  Designation / Role
                </label>
                <ToggleSwitch
                  checked={details.showDesignation}
                  label="Show designation on profile"
                  onChange={(v) => onDetailsChange({ showDesignation: v })}
                />
              </div>
              <input
                id="detail-designation"
                type="text"
                maxLength={40}
                value={details.designation}
                onChange={(e) => onDetailsChange({ designation: e.target.value })}
                placeholder="Specific title, e.g. Founder, Senior Designer"
                className="w-full h-9 rounded-xl border border-border-default bg-surface-card px-3 text-xs text-text-primary focus:border-ink focus:outline-none"
              />
              <div className="flex flex-wrap gap-1">
                {DESIGNATION_SUGGESTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onDetailsChange({ designation: item })}
                    className="rounded-full border border-border-subtle bg-surface-card px-2.5 py-0.5 text-[11px] text-text-secondary hover:border-border-default hover:text-text-primary"
                  >
                    {item}
                  </button>
                ))}
              </div>
              <HiddenFieldPrompt
                value={details.designation}
                visible={details.showDesignation}
                onEnable={() => onDetailsChange({ showDesignation: true })}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="detail-company" className="text-xs font-medium text-text-secondary">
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
                className="w-full h-9 rounded-xl border border-border-default bg-surface-card px-3 text-xs text-text-primary focus:border-ink focus:outline-none"
              />
              <HiddenFieldPrompt
                value={details.company}
                visible={details.showCompany}
                onEnable={() => onDetailsChange({ showCompany: true })}
              />
            </div>
          </div>

          {/* Subgroup 2: Personal Details */}
          <div className="rounded-xl border border-border-subtle overflow-hidden">
            <button
              type="button"
              aria-expanded={personalGroupOpen}
              onClick={() => setPersonalGroupOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left hover:bg-surface-panel/40"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-text-primary">Personal details</span>
                {(details.location.trim() || details.pronouns.trim()) && (
                  <span className="text-[11px] text-text-muted">Configured</span>
                )}
              </div>
              <svg className={`w-3.5 h-3.5 text-text-muted transition-transform ${personalGroupOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {personalGroupOpen && (
              <div className="border-t border-border-subtle p-3.5 grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="detail-location" className="text-xs font-medium text-text-secondary">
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
                    onChange={(e) => onDetailsChange({ location: e.target.value })}
                    placeholder="e.g. Bengaluru, India"
                    className="w-full h-9 rounded-xl border border-border-default bg-surface-panel/40 px-3 text-xs text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none"
                  />
                  <HiddenFieldPrompt
                    value={details.location}
                    visible={details.showLocation}
                    onEnable={() => onDetailsChange({ showLocation: true })}
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="detail-pronouns" className="text-xs font-medium text-text-secondary">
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
                    onChange={(e) => onDetailsChange({ pronouns: e.target.value })}
                    placeholder="e.g. They/Them"
                    className="w-full h-9 rounded-xl border border-border-default bg-surface-panel/40 px-3 text-xs text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none"
                  />
                  <div className="flex flex-wrap gap-1">
                    {PRONOUN_SUGGESTIONS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => onDetailsChange({ pronouns: p })}
                        className="rounded-full border border-border-subtle bg-surface-panel/60 px-2 py-0.5 text-[11px] text-text-secondary hover:border-border-default hover:text-text-primary"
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

          {/* Subgroup 3: Online Presence */}
          <div className="rounded-xl border border-border-subtle overflow-hidden">
            <button
              type="button"
              aria-expanded={onlineGroupOpen}
              onClick={() => setOnlineGroupOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left hover:bg-surface-panel/40"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-text-primary">Online presence</span>
                {details.website.trim() && (
                  <span className="text-[11px] text-text-muted">Configured</span>
                )}
              </div>
              <svg className={`w-3.5 h-3.5 text-text-muted transition-transform ${onlineGroupOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {onlineGroupOpen && (
              <div className="border-t border-border-subtle p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="detail-website" className="text-xs font-medium text-text-secondary">
                    Website
                  </label>
                  <ToggleSwitch
                    checked={details.showWebsite}
                    label="Show website on profile"
                    onChange={(v) => onDetailsChange({ showWebsite: v })}
                  />
                </div>
                <input
                  id="detail-website"
                  type="url"
                  maxLength={120}
                  value={details.website}
                  onChange={(e) => onDetailsChange({ website: e.target.value })}
                  placeholder="https://yourdomain.com"
                  aria-invalid={!websiteValid}
                  className={`w-full h-9 rounded-xl border bg-surface-panel/40 px-3 text-xs text-text-primary focus:bg-surface-card focus:outline-none ${
                    websiteValid
                      ? 'border-border-default focus:border-ink'
                      : 'border-brand focus:border-brand'
                  }`}
                />
                {!websiteValid && (
                  <p className="text-[11px] text-brand">
                    Enter a valid http:// or https:// website URL.
                  </p>
                )}
                <HiddenFieldPrompt
                  value={details.website}
                  visible={details.showWebsite}
                  onEnable={() => onDetailsChange({ showWebsite: true })}
                />
              </div>
            )}
          </div>

          {/* Subgroup 4: Profile Badge */}
          <div className="rounded-xl border border-border-subtle overflow-hidden">
            <button
              type="button"
              aria-expanded={badgeGroupOpen}
              onClick={() => setBadgeGroupOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left hover:bg-surface-panel/40"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-text-primary">Profile badge</span>
                {details.badgeEnabled && (
                  <span className="text-[11px] text-text-muted">{details.badgeLabel}</span>
                )}
              </div>
              <svg className={`w-3.5 h-3.5 text-text-muted transition-transform ${badgeGroupOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {badgeGroupOpen && (
              <div className="border-t border-border-subtle p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-text-primary">Show descriptive badge</p>
                    <p className="text-[11px] text-text-muted">
                      A subtle label near your name (not an official verification badge).
                    </p>
                  </div>
                  <ToggleSwitch
                    checked={details.badgeEnabled}
                    label="Enable profile badge"
                    onChange={(v) => onDetailsChange({ badgeEnabled: v })}
                  />
                </div>

                {details.badgeEnabled && (
                  <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Profile badge label">
                    {BADGE_LABELS.map((label) => {
                      const active = details.badgeLabel === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => onDetailsChange({ badgeLabel: label })}
                          className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                            active
                              ? 'border-ink bg-ink text-white'
                              : 'border-border-subtle bg-surface-panel text-text-secondary hover:border-border-default hover:text-text-primary'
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
