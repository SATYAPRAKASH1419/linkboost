import { NextResponse } from "next/server";
import { ROUTES } from "@/constants/routes";
import { signOutCurrentUser } from "@/server/services/authService";

export async function POST(request: Request) {
  const { origin } = new URL(request.url);
  await signOutCurrentUser();
  return NextResponse.redirect(`${origin}${ROUTES.login}`, {
    status: 303,
  });
}
