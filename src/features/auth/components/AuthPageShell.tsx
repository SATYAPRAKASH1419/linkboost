"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ASSETS } from "@/constants/assets";
import { STRINGS } from "@/constants/strings";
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

export function BrandHeader({ className = "mb-4" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center shrink-0 ${className}`}>
      <img
        src={ASSETS.brand.logoHorizontalLight}
        alt="CrowdUp"
        className="h-8 w-auto"
      />
    </div>
  );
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
            {STRINGS.auth.legal}
          </p>
        </div>
      </section>
    </main>
  );
}

function AuthHeroShowcase() {
  return (
    <section className="hidden lg:block lg:w-1/2 h-full relative border-r border-border-subtle overflow-hidden bg-surface-app">
      {/* 100% Full Edge-to-Edge Storefront Graphic */}
      <Image
        src={STRINGS.auth.hero.imageSrc}
        alt={STRINGS.auth.hero.imageAlt}
        fill
        className="object-cover object-center select-none pointer-events-none"
        priority
        sizes="50vw"
      />

      {/* Floating Value Card Centered at Bottom */}
      <div className="absolute bottom-8 left-8 right-8 z-10 py-4 px-6 rounded-2xl bg-zinc-950/85 backdrop-blur-xl border border-white/10 shadow-2xl text-white flex flex-col items-center text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/20 border border-brand/30 text-blush-strong text-[10px] font-bold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
          {STRINGS.auth.hero.badge}
        </div>
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-tight">
          {STRINGS.auth.hero.title}
        </h2>
      </div>
    </section>
  );
}

function GoogleAuthButton({
  onClick,
  disabled = false,
  label = "Continue with Google",
}: {
  onClick: () => void;
  disabled?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      suppressHydrationWarning
      className="w-full h-11 sm:h-12 flex items-center justify-center gap-3 px-4 rounded-xl bg-white hover:bg-zinc-50/80 active:bg-zinc-100 text-zinc-800 text-sm font-semibold border border-zinc-200 transition-all duration-150 disabled:opacity-50 cursor-pointer shadow-2xs hover:border-zinc-300 active:scale-[0.98]"
    >
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}

function AuthDivider({ label = "or with" }: { label?: string }) {
  return (
    <div className="relative my-4 flex items-center">
      <div className="w-full border-t border-zinc-200/80" />
      <span className="px-3 text-[11px] font-mono uppercase tracking-wider text-zinc-400 bg-white shrink-0">
        {label}
      </span>
      <div className="w-full border-t border-zinc-200/80" />
    </div>
  );
}
