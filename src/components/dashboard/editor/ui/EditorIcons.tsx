// ─── Shared UI atoms for the editor panels ────────────────────────────────────

export function ChevronRight() {
  return (
    <svg
      className="w-4 h-4 text-text-muted"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

export function ChevronLeft() {
  return (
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
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

export function ColorPill({
  hex,
  label,
  onChange,
}: {
  hex: string;
  label: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 px-3 py-2 hover:border-stone-400 dark:hover:border-zinc-600 transition-colors">
      <label className="flex items-center gap-2 cursor-pointer w-full">
        <span
          className="relative h-5 w-5 rounded-[5px] border border-black/15 dark:border-white/15 shrink-0 overflow-hidden"
          style={{ backgroundColor: hex }}
        >
          <input
            type="color"
            value={hex}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
            aria-label={label}
          />
        </span>
        <span className="font-mono-tabular text-xs text-stone-700 dark:text-zinc-300">
          {hex.toUpperCase()}
        </span>
      </label>
    </div>
  );
}

export function PanelBackBtn({
  label,
  onBack,
}: {
  label: string;
  onBack: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="inline-flex items-center gap-2.5 text-base font-semibold text-text-primary hover:text-brand transition-colors group"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-panel text-text-secondary group-hover:bg-brand-muted group-hover:text-brand transition-colors">
        <ChevronLeft />
      </span>
      <span>{label}</span>
    </button>
  );
}

export function DesignRowBtn({
  icon,
  label,
  value,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center gap-3.5 rounded-xl border border-border-subtle bg-surface-card px-3.5 py-3 hover:border-border-default hover:bg-surface-panel/40 transition-all"
    >
      <span className="shrink-0">{icon}</span>
      <span className="flex-1 text-left text-sm font-medium text-text-primary">
        {label}
      </span>
      {value && (
        <span className="text-xs text-text-muted mr-1">{value}</span>
      )}
      <ChevronRight />
    </button>
  );
}
