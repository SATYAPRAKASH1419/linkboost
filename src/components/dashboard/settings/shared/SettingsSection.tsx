import type { ReactNode } from "react";

interface SettingsSectionProps {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  id?: string;
}

/** Reusable card wrapper for a settings section. */
export function SettingsSection({
  title,
  description,
  action,
  children,
  id,
}: SettingsSectionProps) {
  return (
    <section
      id={id}
      className="rounded-xl border border-border-subtle bg-surface-card"
    >
      <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-4">
        <div>
          <h2 className="font-display text-sm font-semibold tracking-tight text-text-primary">
            {title}
          </h2>
          {description && (
            <p className="mt-0.5 text-xs text-text-muted">{description}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className="divide-y divide-border-subtle">{children}</div>
    </section>
  );
}
