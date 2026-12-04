import type { ReactNode } from 'react';

interface EmptyStateBoxProps {
  title: string;
  description: string;
  children?: ReactNode;
  className?: string;
}

export function EmptyStateBox({
  title,
  description,
  children,
  className = 'mt-5',
}: EmptyStateBoxProps) {
  return (
    <div
      className={`${className} rounded-lg border border-dashed border-border-default bg-surface-panel px-6 py-8 text-center`}
    >
      <p className="text-sm font-medium text-text-primary">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-xs text-text-muted">
        {description}
      </p>
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}
