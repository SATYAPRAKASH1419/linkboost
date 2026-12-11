"use client";

export function OptionGroup<T extends string>({
  label,
  value,
  options,
  onSelect,
}: {
  label: string;
  value: T;
  options: Array<{ id: T; label: string }>;
  onSelect: (id: T) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium text-stone-700 dark:text-zinc-300">
        {label}
      </p>
      <div className="flex flex-wrap gap-1 rounded-xl bg-stone-100 dark:bg-zinc-900 p-1">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className={`flex-1 min-w-[64px] rounded-lg px-2.5 py-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                active
                  ? "bg-white dark:bg-zinc-800 text-stone-900 dark:text-white shadow-xs"
                  : "text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ToggleRow({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <span className="text-xs text-stone-700 dark:text-zinc-300">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onToggle}
        className={`w-11 h-6 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
          checked
            ? "bg-stone-900 dark:bg-rose-600"
            : "bg-stone-300 dark:bg-zinc-700"
        }`}
      >
        <span
          className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

export function ColorRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-stone-700 dark:text-zinc-300">{label}</span>
      <label className="flex items-center gap-2 px-2.5 py-1 rounded-lg border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 cursor-pointer">
        <input
          type="color"
          value={value.toLowerCase()}
          onChange={(e) => onChange(e.target.value)}
          className="w-4 h-4 rounded border-0 bg-transparent cursor-pointer"
        />
        <span className="text-[11px] font-mono uppercase text-stone-700 dark:text-zinc-300">
          {value}
        </span>
      </label>
    </div>
  );
}
