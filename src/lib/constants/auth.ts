/**
 * Authentication copy & configuration constants
 */

import { ASSETS } from "./assetConstants";

export const AUTH_COPY = {
  hero: {
    badge: "One link • Every platform • Every lead",
    title: "Turn comments into captured leads & sales.",
    imageAlt: "CrowdUp Creator Storefront Showcase",
    imageSrc: ASSETS.images.auth.creatorStorefront,
  },
  signup: {
    title: "Claim your creator page",
    subtitle:
      "Start capturing leads from your social traffic in under 2 minutes.",
    submitCta: "Claim My Link & Continue →",
    loadingCta: "Creating your account...",
    switchPrompt: "Already have an account?",
    switchCta: "Sign In",
    switchHref: "/login",
  },
  login: {
    title: "Welcome back",
    subtitle: "Sign in to manage your storefront, leads, and analytics.",
    submitCta: "Sign In to Dashboard",
    loadingCta: "Signing in...",
    switchPrompt: "Don't have an account?",
    switchCta: "Create One",
    switchHref: "/signup",
  },
  legal: "By continuing, you agree to our Terms and Privacy Policy.",
} as const;
