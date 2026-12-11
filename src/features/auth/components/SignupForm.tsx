"use client";

import { useState, useRef, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabaseClient";
import { useRouter, useSearchParams } from "next/navigation";
import { STRINGS } from "@/constants/strings";
import { AuthInput } from "./AuthInput";
import { AuthLoadingScreen, AuthPageShell, BrandHeader } from "./AuthPageShell";
import {
  calculatePasswordStrength,
  normalizeUsername,
  validateEmail,
  validatePassword,
  validateUsername,
} from "@/lib/authValidation";
import { useUsernameAvailability } from "@/hooks/useUsernameAvailability";
import { OnboardingWizard } from "@/features/onboarding/components/OnboardingWizard";

export function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isOAuthRedirect = searchParams.get("oauth") === "true";
  const isStepOnboarding = searchParams.get("step") === "onboarding";

  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isOnboarding, setIsOnboarding] = useState(
    isStepOnboarding || isOAuthRedirect,
  );
  const [determinedStep, setDeterminedStep] = useState<number>(1);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const usernameCheck = useUsernameAvailability(username, 350);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    username?: string | null;
    email?: string | null;
    password?: string | null;
  }>({});
  const [isShaking, setIsShaking] = useState(false);

  const usernameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const supabase = createClient();

  useEffect(() => {
    async function checkUser() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          const userMeta = session.user.user_metadata || {};
          if (userMeta.onboarding_completed) {
            router.replace("/dashboard");
            return;
          }

          const { data: profile } = await supabase
            .from("profiles")
            .select("username, display_name, onboarding_completed")
            .eq("id", session.user.id)
            .maybeSingle();

          if (profile?.onboarding_completed) {
            router.replace("/dashboard");
            return;
          }

          const u = userMeta.username || profile?.username || "";
          if (u) setUsername(u);

          let resumeStep = 1;
          if (!u) resumeStep = 1;
          else if (!profile?.display_name && !userMeta.full_name)
            resumeStep = 2;
          else resumeStep = 3;
          setDeterminedStep(resumeStep);

          const isGoogle = session.user.app_metadata?.provider === "google";
          if (isGoogle || isOAuthRedirect || isStepOnboarding) {
            setIsOnboarding(true);
          }
        }
      } catch (err) {
        console.error("Session check error:", err);
      } finally {
        setIsCheckingSession(false);
      }
    }
    checkUser();
  }, [isOAuthRedirect, isStepOnboarding, router, supabase]);

  function triggerShake() {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 450);
  }

  function handleUsernameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const sanitized = e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, "");
    setUsername(sanitized);
    if (hasAttemptedSubmit) {
      setFieldErrors((prev) => ({
        ...prev,
        username: validateUsername(sanitized),
      }));
    }
  }

  function handleEmailChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setEmail(val);
    if (hasAttemptedSubmit) {
      setFieldErrors((prev) => ({ ...prev, email: validateEmail(val) }));
    }
  }

  function handlePasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setPassword(val);
    if (hasAttemptedSubmit) {
      setFieldErrors((prev) => ({
        ...prev,
        password: validatePassword(val, "signup"),
      }));
    }
  }

  async function handleOAuthGoogle() {
    setLoading(true);
    setServerError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/api/auth/callback?next=${encodeURIComponent("/signup?step=onboarding&oauth=true")}`,
      },
    });
    if (error) {
      setServerError(error.message);
      triggerShake();
      setLoading(false);
    }
  }

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    setSuccessMessage(null);
    setHasAttemptedSubmit(true);

    const usernameErr = validateUsername(username);
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password, "signup");
    setFieldErrors({
      username: usernameErr,
      email: emailErr,
      password: passwordErr,
    });

    if (usernameErr || emailErr || passwordErr || !usernameCheck.isAvailable) {
      triggerShake();
      if (usernameErr || !usernameCheck.isAvailable)
        usernameInputRef.current?.focus();
      else if (emailErr) emailInputRef.current?.focus();
      else if (passwordErr) passwordInputRef.current?.focus();
      return;
    }

    setLoading(true);
    const cleanUsername = normalizeUsername(username);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { username: cleanUsername },
        emailRedirectTo: `${location.origin}/api/auth/callback`,
      },
    });

    if (error) {
      setServerError(error.message);
      triggerShake();
    } else if (
      data.user &&
      (!data.user.identities || data.user.identities.length === 0)
    ) {
      setServerError(
        "An account with this email already exists. Please sign in with Google or use the login page.",
      );
      triggerShake();
    } else if (data.session) {
      setIsOnboarding(true);
    } else {
      setSuccessMessage(
        "Account created! Please check your email inbox to confirm your account.",
      );
    }

    setLoading(false);
  }

  if (isCheckingSession) return <AuthLoadingScreen />;

  if (isOnboarding) {
    return (
      <main className="h-screen w-screen bg-surface-panel flex flex-col justify-between py-2 sm:py-3 px-4 sm:px-6 selection:bg-brand/10 selection:text-brand overflow-hidden">
        <BrandHeader className="mb-1 shrink-0" />
        <div className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden">
          <OnboardingWizard
            initialUsername={username}
            isOAuthUser={isOAuthRedirect}
            initialStep={determinedStep as 1 | 2 | 3 | 4}
          />
        </div>
      </main>
    );
  }

  const successBanner = successMessage ? (
    <div
      role="status"
      className="mb-2.5 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs leading-relaxed font-medium flex items-start justify-between gap-2 animate-slide-down-fade shadow-2xs"
    >
      <div className="flex items-start gap-2">
        <svg
          className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
            clipRule="evenodd"
          />
        </svg>
        <span>{successMessage}</span>
      </div>
      <button
        type="button"
        onClick={() => setSuccessMessage(null)}
        className="text-emerald-700/70 hover:text-emerald-800 cursor-pointer text-xs shrink-0 font-bold px-1"
        aria-label="Dismiss notice"
      >
        ÃƒÂ¢Ã…â€œÃ¢â‚¬Â¢
      </button>
    </div>
  ) : null;

  return (
    <AuthPageShell
      title={STRINGS.auth.signup.title}
      subtitle={STRINGS.auth.signup.subtitle}
      switchPrompt={STRINGS.auth.signup.switchPrompt}
      switchCta={STRINGS.auth.signup.switchCta}
      switchHref={STRINGS.auth.signup.switchHref}
      loading={loading}
      isShaking={isShaking}
      serverError={serverError}
      onDismissError={() => setServerError(null)}
      onGoogleAuth={handleOAuthGoogle}
      banner={successBanner}
      compact
    >
      <form onSubmit={handleSignUp} noValidate className="space-y-2">
        <div>
          <AuthInput
            ref={usernameInputRef}
            id="signup-username"
            label="Reserve Link URL"
            type="text"
            value={username}
            onChange={handleUsernameChange}
            placeholder="yourname"
            prefixElement="crowdup.bio/"
            error={
              usernameCheck.status === "taken"
                ? "This handle is already taken"
                : hasAttemptedSubmit &&
                    (fieldErrors.username || usernameCheck.errorMessage)
                  ? fieldErrors.username || usernameCheck.errorMessage
                  : null
            }
            autoComplete="off"
            spellCheck={false}
          />
          <div className="flex items-center justify-between mt-1 px-1 text-[11px]">
            <span className="text-zinc-400">Unique public handle</span>
            <div>
              {usernameCheck.isChecking && (
                <span className="text-zinc-500 flex items-center gap-1 font-medium">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Checking...
                </span>
              )}
              {usernameCheck.status === "available" && (
                <span className="text-emerald-600 font-semibold flex items-center gap-0.5">
                  ÃƒÂ¢Ã…â€œÃ¢â‚¬Å“ Available
                </span>
              )}
              {usernameCheck.status === "taken" && (
                <span className="text-red-500 font-semibold">
                  ÃƒÂ¢Ã…â€œÃ¢â‚¬â€ Taken
                </span>
              )}
            </div>
          </div>
        </div>

        <AuthInput
          ref={emailInputRef}
          id="signup-email"
          label="Email Address"
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="creator@domain.com"
          error={hasAttemptedSubmit ? fieldErrors.email : null}
          autoComplete="email"
        />

        <div>
          <AuthInput
            ref={passwordInputRef}
            id="signup-password"
            label="Create Password"
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="At least 6 characters"
            error={hasAttemptedSubmit ? fieldErrors.password : null}
            autoComplete="new-password"
          />
          <PasswordStrengthMeter password={password} />
        </div>

        <button
          type="submit"
          disabled={
            loading || (username.length > 0 && !usernameCheck.isAvailable)
          }
          suppressHydrationWarning
          className="w-full h-10.5 sm:h-11 mt-1 px-4 rounded-xl bg-brand hover:bg-brand-hover active:scale-[0.98] text-white font-semibold text-sm tracking-wide transition-all duration-150 shadow-md shadow-brand/25 hover:shadow-lg hover:shadow-brand/30 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{STRINGS.auth.signup.loadingCta}</span>
            </>
          ) : (
            <span>{STRINGS.auth.signup.submitCta}</span>
          )}
        </button>
      </form>
    </AuthPageShell>
  );
}

function PasswordStrengthMeter({ password }: { password: string }) {
  if (!password) return null;

  const strength = calculatePasswordStrength(password);

  return (
    <div className="w-full mt-2 flex items-center justify-between gap-3 text-left animate-slide-down-fade">
      <div className="flex items-center gap-1.5 flex-1">
        {[1, 2, 3, 4].map((step) => {
          const isActive = strength.score >= step;
          return (
            <div
              key={step}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                isActive ? strength.color : "bg-zinc-200"
              }`}
            />
          );
        })}
      </div>

      <span
        className={`text-xs font-semibold tracking-wide shrink-0 transition-colors duration-200 ${
          strength.score <= 1
            ? "text-red-500"
            : strength.score === 2
              ? "text-amber-600"
              : "text-emerald-600"
        }`}
      >
        {strength.label}
      </span>
    </div>
  );
}
