import { NextResponse } from "next/server";
import { exchangeOAuthCodeForRedirect } from "@/server/services/authService";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const redirectUrl = await exchangeOAuthCodeForRedirect(
    searchParams.get("code"),
    searchParams.get("next"),
    origin,
  );
  return NextResponse.redirect(redirectUrl);
}
