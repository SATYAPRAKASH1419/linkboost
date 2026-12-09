"use client";

export interface EssentialChecklistItem {
  id: "avatar" | "name" | "bio" | "header";
  label: string;
  done: boolean;
}

export interface QualitySuggestion {
  id: string;
  text: string;
  actionLabel?: string;
  actionId?: "avatar" | "bio" | "details" | "logo";
}

interface HeaderBioOverviewProps {
  saveStatus: "saved" | "saving";
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  essentialChecklist: readonly EssentialChecklistItem[];
  onChecklistClick: (id: EssentialChecklistItem["id"]) => void;
  suggestions: QualitySuggestion[];
  onSuggestionAction: (actionId?: QualitySuggestion["actionId"]) => void;
  onDismissSuggestion: (id: string) => void;
}

export function HeaderBioOverview({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  suggestions,
  onSuggestionAction,
  onDismissSuggestion,
}: HeaderBioOverviewProps) {
  return (
    <>
      {/* Top Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Identity &amp; Header
          </h2>
          <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
            Shape your first impression — click any change to watch the stage
            respond.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            aria-label="Undo Header and Bio change"
            title="Undo"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-subtle bg-surface-card px-2.5 text-xs font-medium text-text-secondary hover:border-border-default hover:text-text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 7v6h6" />
              <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
            </svg>
            <span className="hidden sm:inline">Undo</span>
          </button>

          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            aria-label="Redo Header and Bio change"
            title="Redo"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-subtle bg-surface-card px-2.5 text-xs font-medium text-text-secondary hover:border-border-default hover:text-text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 7v6h-6" />
              <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" />
            </svg>
            <span className="hidden sm:inline">Redo</span>
          </button>
        </div>
      </div>

      {/* Contextual Quality Suggestions (non-blocking, dismissible) */}
      {suggestions.length > 0 && (
        <div className="space-y-2">
          {suggestions.slice(0, 2).map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-card px-3.5 py-2.5 text-xs"
            >
              <p className="text-text-secondary leading-snug">{s.text}</p>
              <div className="flex items-center gap-2 shrink-0">
                {s.actionLabel && (
                  <button
                    type="button"
                    onClick={() => onSuggestionAction(s.actionId)}
                    className="font-semibold text-text-primary underline underline-offset-2 hover:text-brand"
                  >
                    {s.actionLabel}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onDismissSuggestion(s.id)}
                  aria-label="Dismiss suggestion"
                  className="flex h-6 w-6 items-center justify-center rounded-md text-text-subtle hover:bg-surface-panel hover:text-text-primary"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
