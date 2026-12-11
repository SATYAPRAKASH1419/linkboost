import { NextResponse } from "next/server";
import { RESERVED_SLUGS } from "@/lib/authValidation";
import { checkUsernameAvailability } from "@/server/services/authService";

export { RESERVED_SLUGS };

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  try {
    const result = await checkUsernameAvailability(
      searchParams.get("username"),
    );
    return NextResponse.json(result.body, { status: result.status });
  } catch (error) {
    console.error("Unexpected check-username error:", error);
    return NextResponse.json(
      { available: false, error: "Server error checking username" },
      { status: 500 },
    );
  }
}
