'use client';

import { cn } from '@/lib/utils/format';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel?: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
  className?: string;
}

/**
 * Accessible pill toggle switch used across editor, settings, and studio panels.
 */
export function ToggleSwitch({
  checked,
  onChange,
  ariaLabel,
  size = 'sm',
  disabled = false,
  className,
}: ToggleSwitchProps) {
  const isMd = size === 'md';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
        isMd ? 'w-11 h-6' : 'h-5 w-9',
        checked ? 'bg-brand' : 'bg-border-default',
        className,
      )}
    >
      <span
        className={cn(
          'inline-block rounded-full bg-white shadow-xs transition-transform',
          isMd ? 'h-4 w-4' : 'h-3.5 w-3.5',
          isMd
            ? checked
              ? 'translate-x-6'
              : 'translate-x-1'
            : checked
              ? 'translate-x-4.5'
              : 'translate-x-0.5',
        )}
      />
    </button>
  );
}
