import type { ReactNode } from "react";

interface SettingsRowProps {
  label: string;
  description?: string;
  children: ReactNode;
  /** Stacks control below label on small screens when true (default: false) */
  stacked?: boolean;
}

/** A single labelled row inside a SettingsSection. */
export function SettingsRow({
  label,
  description,
  children,
  stacked = false,
}: SettingsRowProps) {
  return (
    <div
      className={`flex gap-4 px-6 py-4 ${stacked ? "flex-col" : "items-center justify-between"}`}
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-text-primary">{label}</p>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-text-muted">
            {description}
          </p>
        )}
      </div>
      <div className={stacked ? "" : "shrink-0"}>{children}</div>
    </div>
  );
}
