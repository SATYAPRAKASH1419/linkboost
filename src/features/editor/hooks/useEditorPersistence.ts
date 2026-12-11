"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SavedPageConfig } from "@/lib/publicPageConfig";

export function useHistoryLocalStorage<T>(
  storageKey: string,
  initialValue: T,
  mergeStored?: (stored: Partial<T>, current: T) => T,
  skipStorageHydration = false,
) {
  const [value, setValue] = useState<T>(initialValue);
  const [past, setPast] = useState<T[]>([]);
  const [future, setFuture] = useState<T[]>([]);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving">("saved");
  const hydratedRef = useRef(false);
  const mergeRef = useRef(mergeStored);

  useEffect(() => {
    mergeRef.current = mergeStored;
  }, [mergeStored]);

  useEffect(() => {
    if (skipStorageHydration) {
      hydratedRef.current = true;
      return;
    }
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<T>;
          setValue((prev) =>
            mergeRef.current
              ? mergeRef.current(parsed, prev)
              : { ...prev, ...parsed },
          );
        }
      } catch {
        // Ignore malformed storage and keep defaults
      } finally {
        hydratedRef.current = true;
      }
    });
    return () => {
      cancelled = true;
    };
  }, [storageKey, skipStorageHydration]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(value));
      } catch {
        // Ignore storage quota errors
      }
      setSaveStatus("saved");
    }, 200);
    return () => window.clearTimeout(timer);
  }, [storageKey, value]);

  const update = useCallback((updater: (prev: T) => T) => {
    setSaveStatus("saving");
    setValue((prev) => {
      const next = updater(prev);
      if (next === prev) return prev;
      setPast((p) => [...p.slice(-24), prev]);
      setFuture([]);
      return next;
    });
  }, []);

  const undo = useCallback(() => {
    setPast((p) => {
      if (p.length === 0) return p;
      const previous = p[p.length - 1];
      setValue((curr) => {
        setFuture((f) => [curr, ...f]);
        return previous;
      });
      setSaveStatus("saving");
      return p.slice(0, -1);
    });
  }, []);

  const redo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const [next, ...rest] = f;
      setValue((curr) => {
        setPast((p) => [...p.slice(-24), curr]);
        return next;
      });
      setSaveStatus("saving");
      return rest;
    });
  }, []);

  return {
    value,
    saveStatus,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    update,
    undo,
    redo,
  };
}

export function usePageConfigSync(
  username: string,
  payload: SavedPageConfig,
  initialPageConfig: Partial<SavedPageConfig> | null | undefined,
  onHydrateFromStorage: (parsed: Partial<SavedPageConfig>) => void,
) {
  const storageKey = `crowdup:page-config:${username || "default"}`;
  const hydratedRef = useRef(false);
  const hydrateCallbackRef = useRef(onHydrateFromStorage);

  useEffect(() => {
    hydrateCallbackRef.current = onHydrateFromStorage;
  }, [onHydrateFromStorage]);

  useEffect(() => {
    if (initialPageConfig) {
      hydratedRef.current = true;
      return;
    }
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<SavedPageConfig>;
          hydrateCallbackRef.current(parsed);
        }
      } catch {
        // Ignore malformed storage
      } finally {
        hydratedRef.current = true;
      }
    });
    return () => {
      cancelled = true;
    };
  }, [storageKey, initialPageConfig]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(payload));
      } catch {
        // Ignore storage quota errors
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [storageKey, payload]);
}
