'use client';

import { useState, useRef, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { AUTH_COPY } from '@/lib/constants/auth';
import { AuthInput } from './AuthInput';
import { AuthLoadingScreen, AuthPageShell } from './AuthPageShell';
import { validateEmail, validatePassword } from '@/lib/validation/authValidation';

export function LoginForm() {
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string | null; password?: string | null }>({});
  const [isShaking, setIsShaking] = useState(false);

  const emailInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function checkActiveSession() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          const userMeta = session.user.user_metadata || {};
          if (userMeta.onboarding_completed) {
            router.replace('/dashboard');
            return;
          }

          const { data: profile } = await supabase
            .from('profiles')
            .select('onboarding_completed')
            .eq('id', session.user.id)
            .maybeSingle();

          if (profile?.onboarding_completed) {
            router.replace('/dashboard');
            return;
          }

          router.replace('/signup?step=onboarding');
          return;
        }
      } catch (err) {
        console.error('Session check error on login:', err);
      } finally {
        setIsCheckingSession(false);
      }
    }
    checkActiveSession();
  }, [router, supabase]);

  function triggerShake() {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 450);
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
      setFieldErrors((prev) => ({ ...prev, password: validatePassword(val, 'login') }));
    }
  }

  async function handleOAuthGoogle() {
    setLoading(true);
    setServerError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${location.origin}/api/auth/callback` },
    });
    if (error) {
      setServerError(error.message);
      triggerShake();
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    setHasAttemptedSubmit(true);

    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password, 'login');
    setFieldErrors({ email: emailErr, password: passwordErr });

    if (emailErr || passwordErr) {
      triggerShake();
      if (emailErr) emailInputRef.current?.focus();
      else if (passwordErr) passwordInputRef.current?.focus();
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setServerError(error.message);
      triggerShake();
      setLoading(false);
    } else {
      router.push('/dashboard');
      router.refresh();
    }
  }

  if (isCheckingSession) return <AuthLoadingScreen />;

  return (
    <AuthPageShell
      title={AUTH_COPY.login.title}
      subtitle={AUTH_COPY.login.subtitle}
      switchPrompt={AUTH_COPY.login.switchPrompt}
      switchCta={AUTH_COPY.login.switchCta}
      switchHref={AUTH_COPY.login.switchHref}
      loading={loading}
      isShaking={isShaking}
      serverError={serverError}
      onGoogleAuth={handleOAuthGoogle}
    >
      <form onSubmit={handleLogin} noValidate className="space-y-3">
        <AuthInput
          ref={emailInputRef}
          id="login-email"
          label="Email Address"
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="creator@domain.com"
          error={hasAttemptedSubmit ? fieldErrors.email : null}
          autoComplete="email"
          autoFocus
        />

        <AuthInput
          ref={passwordInputRef}
          id="login-password"
          label="Password"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="••••••••"
          error={hasAttemptedSubmit ? fieldErrors.password : null}
          accessory={
            <a
              href="#forgot"
              onClick={(e) => {
                e.preventDefault();
                alert('Password reset link will be sent to your email address.');
              }}
              className="text-xs text-brand hover:underline font-semibold transition"
            >
              Forgot?
            </a>
          }
          autoComplete="current-password"
        />

        <button
          type="submit"
          disabled={loading}
          suppressHydrationWarning
          className="w-full h-11 sm:h-11.5 mt-1.5 px-4 rounded-xl bg-brand hover:bg-brand-hover active:scale-[0.98] text-white font-semibold text-sm tracking-wide transition-all duration-150 shadow-md shadow-brand/25 hover:shadow-lg hover:shadow-brand/30 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              <span>{AUTH_COPY.login.loadingCta}</span>
            </>
          ) : (
            <span>{AUTH_COPY.login.submitCta}</span>
          )}
        </button>
      </form>
    </AuthPageShell>
  );
}
