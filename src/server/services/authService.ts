import { createClient } from "@/server/db/server";
import {
  RESERVED_SLUGS,
  normalizeUsername,
  validateUsername,
} from "@/lib/authValidation";
import { ROUTES } from "@/constants/routes";

export async function checkUsernameAvailability(rawUserName: string | null) {
  if (!rawUserName) {
    return {
      status: 400,
      body: { available: false, error: "Username is required" },
    };
  }

  const username = normalizeUsername(rawUserName);
  const validationError = validateUsername(username);
  if (validationError) {
    return {
      status: 200,
      body: { available: false, error: validationError },
    };
  }

  if (RESERVED_SLUGS.has(username)) {
    return {
      status: 200,
      body: {
        available: false,
        error: "This handle is reserved. Please pick another.",
      },
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("username")
    .eq("username", username)
    .maybeSingle();

  if (error && error.code !== "PGRST116") {
    console.log("Supabase username check error:", error);
    return {
      status: 500,
      body: { available: false, error: "Failed to verify handle availability" },
    };
  }

  const isTaken = Boolean(data?.username);
  return {
    status: 200,
    body: {
      available: !isTaken,
      username,
      error: isTaken ? "This handle is already taken" : null,
    },
  };
}

export async function exchangeOAuthCodeForRedirect(
  code: string | null,
  rawNext: string | null,
  origin: string,
): Promise<string> {
  // Sanitize redirect destination: must be a local relative path to avoid open redirects
  const safeNext =
    rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//")
      ? rawNext
      : ROUTES.dashboard.root;

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const hasUsername = Boolean(user?.user_metadata?.username);
      const isOnboardingCompleted = Boolean(
        user?.user_metadata?.onboarding_completed,
      );

      // If user came from signup flow OR hasn't completed onboarding, route to onboarding phases
      if (
        safeNext.includes("step=onboarding") ||
        !hasUsername ||
        !isOnboardingCompleted
      ) {
        return `${origin}${ROUTES.signupOnboardingOauth}`;
      }

      return `${origin}${safeNext}`;
    }
  }

  return `${origin}${ROUTES.login}?error=Could not authenticate user`;
}

export async function signOutCurrentUser(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
}
