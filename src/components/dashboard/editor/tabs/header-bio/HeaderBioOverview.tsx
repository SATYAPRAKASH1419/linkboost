'use client';

export interface EssentialChecklistItem {
  id: 'avatar' | 'name' | 'bio' | 'header';
  label: string;
  done: boolean;
}

export interface QualitySuggestion {
  id: string;
  text: string;
  actionLabel?: string;
  actionId?: 'avatar' | 'bio' | 'details' | 'logo';
}

interface HeaderBioOverviewProps {
  saveStatus: 'saved' | 'saving';
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  essentialChecklist: readonly EssentialChecklistItem[];
  onChecklistClick: (id: EssentialChecklistItem['id']) => void;
  suggestions: QualitySuggestion[];
  onSuggestionAction: (actionId?: QualitySuggestion['actionId']) => void;
  onDismissSuggestion: (id: string) => void;
}

export function HeaderBioOverview({
  saveStatus,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  essentialChecklist,
  onChecklistClick,
  suggestions,
  onSuggestionAction,
  onDismissSuggestion,
}: HeaderBioOverviewProps) {
  const essentialDoneCount = essentialChecklist.filter((i) => i.done).length;
  const essentialPct = Math.round((essentialDoneCount / essentialChecklist.length) * 100);

  return (
    <>
      {/* Top Header + Save Status + Undo / Redo */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-semibold text-text-primary tracking-tight">
              Header &amp; Bio
            </h2>
            <span
              className="rounded-full border border-border-subtle bg-surface-panel px-2 py-0.5 text-[10px] font-medium text-text-muted"
              aria-live="polite"
            >
              {saveStatus === 'saving' ? 'Saving...' : 'Saved locally'}
            </span>
          </div>
          <p className="text-xs text-text-muted mt-0.5">
            Simple by default — shape your first impression and preview changes live.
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
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 7v6h-6" />
              <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" />
            </svg>
            <span className="hidden sm:inline">Redo</span>
          </button>
        </div>
      </div>

      {/* Essential Setup Indicator (separates required setup from optional fields) */}
      <div className="rounded-2xl border border-border-subtle bg-surface-panel/50 px-4 py-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-text-primary">
            Essential setup: <span className="font-mono">{essentialPct}%</span>
          </p>
          <span className="text-[11px] text-text-muted">
            {essentialDoneCount}/{essentialChecklist.length} core items
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
          <div
            className="h-full rounded-full bg-ink transition-all duration-300"
            style={{ width: `${essentialPct}%` }}
          />
        </div>
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {essentialChecklist.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onChecklistClick(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                item.done
                  ? 'border-border-subtle bg-surface-card text-text-muted'
                  : 'border-border-default bg-surface-card text-text-primary hover:border-ink'
              }`}
            >
              <span
                className={`flex h-3.5 w-3.5 items-center justify-center rounded-full text-[9px] font-bold ${
                  item.done
                    ? 'bg-emerald-500/15 text-emerald-700'
                    : 'bg-surface-panel text-text-subtle'
                }`}
                aria-hidden="true"
              >
                {item.done ? '✓' : '·'}
              </span>
              <span className={item.done ? 'line-through decoration-text-subtle/60' : 'font-medium'}>
                {item.label}
              </span>
            </button>
          ))}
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
