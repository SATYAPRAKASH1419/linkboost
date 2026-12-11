import Link from "next/link";
import { connection } from "next/server";
import { getAuthUserSummary } from "@/server/services/profileService";
import { ButtonLink, buttonBaseClasses } from "./LandingPrimitives";
import { STRINGS } from "@/constants/strings";
import { MobileMenu } from "./MobileMenu";

/** Logged-out fallback shown while streaming / during static prerender */
export function HeaderAuthFallback() {
  const { login, signup } = STRINGS.landing.header;
  return (
    <>
      <Link
        href={login.href}
        className="fill-hover hidden rounded-full px-4 py-2 text-[15px] font-medium text-ink transition-colors duration-300 ease-out-quart [--fill:var(--color-surface-subtle)] sm:block"
      >
        {login.label}
      </Link>
      <ButtonLink
        href={signup.href}
        variant="ink"
        className="[--fill:var(--color-brand)]!"
      >
        {signup.label}
      </ButtonLink>
      <MobileMenu isLoggedIn={false} />
    </>
  );
}

/** Async Ã¢â‚¬â€ reads cookies(). Must be wrapped in <Suspense> in the parent. */
export async function HeaderAuthControls() {
  const { login, signup } = STRINGS.landing.header;
  await connection();
  const user = await getAuthUserSummary();
  const isLoggedIn = !!user;

  if (isLoggedIn) {
    return (
      <>
        <Link
          href="/dashboard"
          className="fill-hover hidden rounded-full px-4 py-2 text-[15px] font-medium text-ink transition-colors duration-300 ease-out-quart [--fill:var(--color-surface-subtle)] sm:block"
        >
          Dashboard
        </Link>
        <form action="/api/auth/signout" method="POST">
          <button
            type="submit"
            className={`${buttonBaseClasses} bg-ink text-white h-11 px-5 text-sm [--fill:var(--color-brand)]!`}
          >
            Log out
          </button>
        </form>
        <MobileMenu isLoggedIn={true} />
      </>
    );
  }

  return (
    <>
      <Link
        href={login.href}
        className="fill-hover hidden rounded-full px-4 py-2 text-[15px] font-medium text-ink transition-colors duration-300 ease-out-quart [--fill:var(--color-surface-subtle)] sm:block"
      >
        {login.label}
      </Link>
      <ButtonLink
        href={signup.href}
        variant="ink"
        className="[--fill:var(--color-brand)]!"
      >
        {signup.label}
      </ButtonLink>
      <MobileMenu isLoggedIn={false} />
    </>
  );
}
