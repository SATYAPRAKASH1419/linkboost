export type AppTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'linkboost-theme';

const listeners = new Set<() => void>();

export function getThemeSnapshot(): AppTheme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function getServerThemeSnapshot(): AppTheme {
  return 'light';
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function applyAppTheme(next: AppTheme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (next === 'dark') {
    root.classList.add('dark');
    root.setAttribute('data-theme', 'dark');
  } else {
    root.classList.remove('dark');
    root.setAttribute('data-theme', 'light');
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
  listeners.forEach((listener) => listener());
}

export function toggleAppTheme(): AppTheme {
  const next: AppTheme = getThemeSnapshot() === 'dark' ? 'light' : 'dark';
  applyAppTheme(next);
  return next;
}
