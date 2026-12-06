'use client';

import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils/format';

export type AlertBannerVariant = 'error' | 'warning' | 'success' | 'info';

interface AlertBannerProps {
  variant?: AlertBannerVariant;
  children: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
  icon?: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<AlertBannerVariant, string> = {
  error: 'bg-sushi-error-bg border-sushi-error/25 text-sushi-error',
  warning: 'bg-sushi-warning-bg border-border-subtle text-text-secondary',
  success: 'bg-sushi-success-bg border-sushi-success/25 text-sushi-success',
  info: 'bg-surface-subtle border-border-subtle text-text-secondary',
};

/**
 * Shared alert/notice banner with optional dismiss button.
 */
export function AlertBanner({
  variant = 'error',
  children,
  onDismiss,
  dismissLabel = 'Dismiss',
  icon,
  className,
}: AlertBannerProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-xl border px-3.5 py-2.5 text-xs flex items-start gap-2.5',
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {icon ? <span className="shrink-0 mt-0.5">{icon}</span> : null}
      <div className="flex-1 min-w-0">{children}</div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="shrink-0 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      ) : null}
    </div>
  );
}
