import { NextResponse } from "next/server";
import { onboardingPayloadSchema } from "@/server/validators/onboarding";
import { completeUserOnboarding } from "@/server/services/onboardingService";

export async function POST(request: Request) {
  try {
    const rawBody = await request.json().catch(() => null);
    const parseResult = onboardingPayloadSchema.safeParse(rawBody);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          error:
            parseResult.error.issues[0]?.message ||
            "Invalid onboarding payload",
        },
        { status: 400 },
      );
    }

    const result = await completeUserOnboarding(parseResult.data);
    return NextResponse.json(result.body, { status: result.status });
  } catch (error) {
    console.error("Unexpected onboarding completion error:", error);
    return NextResponse.json(
      { error: "An unexpected server error occurred." },
      { status: 500 },
    );
  }
}
