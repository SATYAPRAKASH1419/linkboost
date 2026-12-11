"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { ROUTES } from "@/constants/routes";
import { normalizeUsername, validateUsername } from "@/lib/authValidation";

export type UsernameCheckStatus =
  "idle" | "checking" | "available" | "taken" | "error";

export interface UseUsernameAvailabilityReturn {
  status: UsernameCheckStatus;
  isAvailable: boolean;
  isChecking: boolean;
  errorMessage: string | null;
  checkUsernameNow: (value: string) => Promise<void>;
}

interface ServerCheckState {
  status: UsernameCheckStatus;
  errorMessage: string | null;
  checkedUsername: string;
}

async function fetchUsernameAvailability(
  targetUsername: string,
  signal?: AbortSignal,
): Promise<ServerCheckState> {
  const res = await fetch(
    `${ROUTES.api.auth.checkUsername}?username=${encodeURIComponent(targetUsername)}`,
    signal ? { signal } : undefined,
  );

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    return {
      status: "error",
      errorMessage: body.error || "Could not verify username",
      checkedUsername: targetUsername,
    };
  }

  const data = await res.json();
  if (data.available) {
    return {
      status: "available",
      errorMessage: null,
      checkedUsername: targetUsername,
    };
  }

  return {
    status: "taken",
    errorMessage: data.error || "Username is already taken",
    checkedUsername: targetUsername,
  };
}

export function useUsernameAvailability(
  username: string,
  debounceMs: number = 380,
): UseUsernameAvailabilityReturn {
  const clean = normalizeUsername(username);
  const clientError = clean ? validateUsername(clean) : null;

  const [serverState, setServerState] = useState<ServerCheckState>({
    status: "idle",
    errorMessage: null,
    checkedUsername: "",
  });

  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // If handle is empty or fails synchronous client validation, abort any ongoing requests
    if (!clean || clientError) {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      return;
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const timer = setTimeout(async () => {
      try {
        const nextState = await fetchUsernameAvailability(
          clean,
          controller.signal,
        );
        setServerState(nextState);
      } catch (err: unknown) {
        if ((err as Error)?.name === "AbortError") return;
        setServerState({
          status: "error",
          errorMessage: "Failed to connect to verification service",
          checkedUsername: clean,
        });
      }
    }, debounceMs);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [clean, clientError, debounceMs]);

  const checkUsernameNow = useCallback(async (val: string) => {
    const valClean = normalizeUsername(val);
    const err = validateUsername(valClean);
    if (err) {
      setServerState({
        status: "error",
        errorMessage: err,
        checkedUsername: valClean,
      });
      return;
    }

    setServerState({
      status: "checking",
      errorMessage: null,
      checkedUsername: "",
    });

    try {
      const nextState = await fetchUsernameAvailability(valClean);
      setServerState(nextState);
    } catch {
      setServerState({
        status: "error",
        errorMessage: "Error checking handle availability",
        checkedUsername: valClean,
      });
    }
  }, []);

  // Compute status and errorMessage without synchronous setState inside useEffect
  let currentStatus: UsernameCheckStatus;
  let currentError: string | null;

  if (!clean) {
    currentStatus = "idle";
    currentError = null;
  } else if (clientError) {
    currentStatus = "error";
    currentError = clientError;
  } else if (serverState.checkedUsername === clean) {
    currentStatus = serverState.status;
    currentError = serverState.errorMessage;
  } else {
    currentStatus = "checking";
    currentError = null;
  }

  return {
    status: currentStatus,
    isAvailable: currentStatus === "available",
    isChecking: currentStatus === "checking",
    errorMessage: currentError,
    checkUsernameNow,
  };
}
