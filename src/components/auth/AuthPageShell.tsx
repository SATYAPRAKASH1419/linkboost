"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { AUTH_COPY } from "@/lib/constants/auth";
import { AuthHeroShowcase } from "./AuthHeroShowcase";
import { BrandHeader } from "./BrandHeader";
import { GoogleAuthButton } from "./GoogleAuthButton";
import { AuthDivider } from "./AuthDivider";
import { CrowdUpLoadingScreen } from "@/components/ui/CrowdUpLoader";

interface AuthPageShellProps {
  title: string;
  subtitle: string;
  switchPrompt: string;
  switchCta: string;
  switchHref: string;
  loading: boolean;
  isShaking: boolean;
  serverError: string | null;
  onDismissError?: () => void;
  onGoogleAuth: () => void;
  banner?: ReactNode;
  children: ReactNode;
  compact?: boolean;
}

export function AuthLoadingScreen() {
  return (
    <CrowdUpLoadingScreen
      size={52}
      className="h-screen w-screen bg-surface-app"
    />
  );
}

export function AuthPageShell({
  title,
  subtitle,
  switchPrompt,
  switchCta,
  switchHref,
  loading,
  isShaking,
  serverError,
  onDismissError,
  onGoogleAuth,
  banner,
  children,
  compact = false,
}: AuthPageShellProps) {
  return (
    <main className="h-screen w-screen bg-surface-app text-text-primary flex flex-col lg:flex-row antialiased selection:bg-brand/10 selection:text-brand overflow-hidden">
      <AuthHeroShowcase />

      <section
        className={
          compact
            ? "flex-1 h-full flex flex-col justify-start lg:justify-center px-5 py-6 sm:px-8 sm:py-8 lg:p-8 xl:p-12 bg-surface-card overflow-y-auto overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            : "flex-1 h-full flex flex-col justify-center px-5 py-4 sm:px-8 sm:py-6 lg:p-8 xl:p-12 bg-surface-card overflow-hidden"
        }
      >
        <div
          className={`my-auto w-full max-w-sm sm:max-w-md lg:max-w-sm mx-auto flex flex-col justify-center ${
            compact ? "py-2" : ""
          } transition-transform ${isShaking ? "animate-form-shake" : ""}`}
        >
          <BrandHeader
            className={compact ? "mb-1.5 sm:mb-2" : "mb-2 sm:mb-3"}
          />

          <div
            className={`${compact ? "space-y-0.5 mb-2.5" : "space-y-1 mb-3"} text-center`}
          >
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 leading-snug">
              {title}
            </h1>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-xs mx-auto">
              {subtitle}
            </p>
          </div>

          <GoogleAuthButton onClick={onGoogleAuth} disabled={loading} />
          <AuthDivider />

          {serverError && (
            <div
              role="alert"
              className="mb-2.5 p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs leading-relaxed flex items-start justify-between gap-2 font-medium animate-slide-down-fade shadow-2xs"
            >
              <div className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5 text-red-600"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{serverError}</span>
              </div>
              {onDismissError && (
                <button
                  type="button"
                  onClick={onDismissError}
                  className="text-red-600/70 hover:text-red-600 cursor-pointer text-xs shrink-0 font-bold px-1"
                  aria-label="Dismiss alert"
                >
                  ✕
                </button>
              )}
            </div>
          )}

          {banner}
          {children}

          <div
            className={`${compact ? "mt-2.5" : "mt-3"} text-center text-xs text-zinc-500`}
          >
            {switchPrompt}{" "}
            <Link
              href={switchHref}
              className="text-brand hover:underline font-semibold ml-1"
            >
              {switchCta}
            </Link>
          </div>

          <p
            className={`${
              compact ? "mt-2 text-[10px]" : "mt-3 text-[10.5px]"
            } text-center text-zinc-400 leading-normal max-w-xs mx-auto`}
          >
            {AUTH_COPY.legal}
          </p>
        </div>
      </section>
    </main>
  );
}
