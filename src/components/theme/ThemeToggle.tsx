"use client";

import { useSyncExternalStore } from "react";
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
  toggleAppTheme,
} from "@/lib/theme/themeStore";

interface ThemeToggleProps {
  variant?: "icon" | "sidebar";
  collapsed?: boolean;
  className?: string;
}

function SunIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function ThemeToggle({
  variant = "icon",
  collapsed = false,
  className = "",
}: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  if (variant === "sidebar") {
    return (
      <button
        type="button"
        onClick={toggleAppTheme}
        title={label}
        aria-label={label}
        aria-pressed={isDark}
        className={`flex w-full items-center rounded-lg py-2 text-xs font-medium text-text-secondary transition-colors hover:bg-surface-panel hover:text-text-primary ${
          collapsed ? "justify-center px-2" : "justify-between px-2.5"
        } ${className}`}
      >
        <span className="flex items-center gap-2">
          {isDark ? (
            <SunIcon className="w-3.5 h-3.5 shrink-0 text-brand-secondary" />
          ) : (
            <MoonIcon className="w-3.5 h-3.5 shrink-0 text-text-muted" />
          )}
          {!collapsed && <span>Dark mode</span>}
        </span>
        {!collapsed && (
          <span
            aria-hidden="true"
            className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
              isDark
                ? "bg-brand justify-end"
                : "bg-border-default justify-start"
            }`}
          >
            <span className="h-3 w-3 rounded-full bg-white shadow-xs" />
          </span>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleAppTheme}
      title={label}
      aria-label={label}
      aria-pressed={isDark}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface-card text-text-secondary transition-colors hover:border-brand/40 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`}
    >
      {isDark ? (
        <SunIcon className="w-4 h-4 text-brand-secondary" />
      ) : (
        <MoonIcon className="w-4 h-4" />
      )}
    </button>
  );
}
