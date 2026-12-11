"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AI_BIO_TASKS,
  BIO_TONES,
  type AiBioTask,
  type BioTone,
} from "@/features/editor/data/bioTemplates";

interface AiBioModalProps {
  displayName: string;
  currentBio?: string;
  initialDesignation?: string;
  maxLength?: number;
  onClose: () => void;
  onApply: (bio: string) => void;
}

export function AiBioModal({
  displayName,
  currentBio = "",
  initialDesignation = "",
  maxLength = 160,
  onClose,
  onApply,
}: AiBioModalProps) {
  const [task, setTask] = useState<AiBioTask>(
    currentBio.trim() ? "rewrite" : "generate",
  );
  const [profession, setProfession] = useState(initialDesignation);
  const [audience, setAudience] = useState("");
  const [whatYouDo, setWhatYouDo] = useState("");
  const [tone, setTone] = useState<BioTone>("Friendly");

  const [loading, setLoading] = useState(false);
  const [unavailableReason, setUnavailableReason] = useState<string | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [draftBio, setDraftBio] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  async function handleGenerate() {
    setError(null);
    setUnavailableReason(null);
    setLoading(true);
    try {
      const res = await fetch("/api/ai/bio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName,
          currentBio,
          task,
          profession,
          audience,
          whatYouDo,
          tone,
          maxLength,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 503 || data.available === false) {
        setUnavailableReason(
          data.error ||
            "AI bio generation is not configured yet. Connect an AI provider key on the server to enable live suggestions.",
        );
        return;
      }

      if (!res.ok) {
        setError(data.error || "Could not generate bio suggestions.");
        return;
      }

      const list: string[] = Array.isArray(data.suggestions)
        ? data.suggestions
        : [];
      setSuggestions(list);
      setSelectedIdx(0);
      setDraftBio(list[0] ?? "");
    } catch {
      setError("Network error while contacting the AI bio service.");
    } finally {
      setLoading(false);
    }
  }

  function handleSelectSuggestion(idx: number) {
    setSelectedIdx(idx);
    setDraftBio(suggestions[idx] ?? "");
  }

  async function handleCopy() {
    if (!draftBio.trim()) return;
    try {
      await navigator.clipboard.writeText(draftBio);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  }

  const modalNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Generate bio with AI"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="studio-darkroom fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 overscroll-contain overflow-y-auto"
    >
      <div className="studio-inspector w-full max-w-lg rounded-2xl border border-border-default bg-surface-card text-text-primary p-5 shadow-xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              Generate bio with AI
            </h3>
            <p className="text-xs text-text-muted mt-0.5">
              Share a few details and we will draft concise bios under{" "}
              {maxLength} characters.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI bio generator"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-surface-panel hover:text-text-primary"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-text-secondary">
            What would you like to do?
          </p>
          <div
            className="flex flex-wrap gap-1.5"
            role="radiogroup"
            aria-label="AI writing task"
          >
            {AI_BIO_TASKS.map((t) => {
              const active = task === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTask(t.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-border-subtle bg-surface-panel text-text-secondary hover:border-border-default hover:text-text-primary"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="ai-bio-profession"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Profession or niche
            </label>
            <input
              id="ai-bio-profession"
              type="text"
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              placeholder="e.g. Product Designer"
              className="w-full h-9 rounded-xl border border-border-default bg-surface-panel/40 px-3 text-xs text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="ai-bio-audience"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Target audience
            </label>
            <input
              id="ai-bio-audience"
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g. Early-stage founders"
              className="w-full h-9 rounded-xl border border-border-default bg-surface-panel/40 px-3 text-xs text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="ai-bio-what"
            className="block text-xs font-medium text-text-secondary mb-1"
          >
            What you do or offer
          </label>
          <input
            id="ai-bio-what"
            type="text"
            value={whatYouDo}
            onChange={(e) => setWhatYouDo(e.target.value)}
            placeholder="e.g. Designing high-converting SaaS landing pages & Figma kits"
            className="w-full h-9 rounded-xl border border-border-default bg-surface-panel/40 px-3 text-xs text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none"
          />
        </div>

        <div>
          <p className="text-xs font-medium text-text-secondary mb-1.5">
            Preferred tone
          </p>
          <div
            className="flex flex-wrap gap-1.5"
            role="radiogroup"
            aria-label="Preferred tone"
          >
            {BIO_TONES.map((t) => {
              const active = tone === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTone(t)}
                  className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-border-subtle bg-surface-panel text-text-secondary hover:border-border-default hover:text-text-primary"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {unavailableReason && (
          <div className="rounded-xl border border-border-default bg-surface-panel/70 p-3.5 space-y-2">
            <p className="text-xs font-semibold text-text-primary">
              AI service not configured
            </p>
            <p className="text-xs text-text-muted leading-relaxed">
              {unavailableReason}
            </p>
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-brand/30 bg-blush/50 px-3 py-2 text-xs text-brand"
          >
            {error}
          </p>
        )}

        {suggestions.length > 0 && (
          <div className="space-y-3 border-t border-border-subtle pt-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-text-primary">
                Suggestions
              </p>
              <button
                type="button"
                onClick={handleGenerate}
                disabled={loading}
                className="text-xs font-medium text-text-muted hover:text-text-primary underline underline-offset-2 disabled:opacity-50"
              >
                Regenerate
              </button>
            </div>
            <div className="space-y-2">
              {suggestions.map((item, idx) => {
                const active = selectedIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectSuggestion(idx)}
                    className={`w-full rounded-xl border p-2.5 text-left text-xs leading-relaxed transition-all ${
                      active
                        ? "border-ink bg-surface-panel ring-1 ring-ink text-text-primary"
                        : "border-border-subtle bg-surface-card text-text-secondary hover:border-border-default"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="ai-bio-edit"
                  className="text-xs font-medium text-text-secondary"
                >
                  Edit selected bio
                </label>
                <span className="font-mono text-[11px] text-text-subtle">
                  {draftBio.length}/{maxLength}
                </span>
              </div>
              <textarea
                id="ai-bio-edit"
                rows={2}
                maxLength={maxLength}
                value={draftBio}
                onChange={(e) => setDraftBio(e.target.value)}
                className="w-full rounded-xl border border-border-default bg-surface-panel/40 p-2.5 text-xs text-text-primary focus:border-ink focus:bg-surface-card focus:outline-none resize-none"
              />
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="h-9 rounded-xl border border-border-default bg-surface-panel px-3.5 text-xs font-semibold text-text-primary hover:bg-surface-subtle disabled:opacity-50 transition-colors"
          >
            {loading
              ? "Generating..."
              : suggestions.length > 0
                ? "Regenerate"
                : "Generate suggestions"}
          </button>

          <div className="flex items-center gap-2">
            {draftBio && (
              <button
                type="button"
                onClick={handleCopy}
                className="h-9 rounded-xl px-3 text-xs font-medium text-text-muted hover:bg-surface-panel hover:text-text-primary"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-xl px-3 text-xs font-medium text-text-muted hover:bg-surface-panel hover:text-text-primary"
            >
              Cancel
            </button>
            {draftBio && (
              <button
                type="button"
                onClick={() => {
                  onApply(draftBio.slice(0, maxLength));
                  onClose();
                }}
                className="h-9 rounded-xl bg-ink px-4 text-xs font-semibold text-white hover:bg-ink-soft active:scale-[0.98]"
              >
                Use this bio
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalNode, document.body);
}
