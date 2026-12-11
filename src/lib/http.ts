import { NextResponse } from "next/server";
import type { ZodType } from "zod";

/**
 * Standard JSON success response for admin/structured API routes.
 */
export function apiOk<T extends Record<string, unknown>>(
  payload: T,
  status = 200,
) {
  return NextResponse.json({ success: true, ...payload }, { status });
}

/**
 * Standard JSON error response for admin/structured API routes.
 */
export function apiError(code: string, message: string, status = 400) {
  return NextResponse.json(
    { success: false, error: { code, message } },
    { status },
  );
}

/**
 * Parses and validates a JSON request body against a Zod schema.
 */
export async function parseJsonBody<T>(
  request: Request,
  schema: ZodType<T>,
  fallbackMessage = "Invalid request payload.",
): Promise<
  { ok: true; data: T } | { ok: false; response: ReturnType<typeof apiError> }
> {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return {
      ok: false,
      response: apiError(
        "VALIDATION_ERROR",
        parsed.error.issues[0]?.message ?? fallbackMessage,
        400,
      ),
    };
  }
  return { ok: true, data: parsed.data };
}

/**
 * Parses bounded `page` and `limit` query parameters from URL searchParams.
 */
export function parsePagination(
  searchParams: URLSearchParams,
  options: { defaultLimit?: number; maxLimit?: number } = {},
) {
  const defaultLimit = options.defaultLimit ?? 20;
  const maxLimit = options.maxLimit ?? 100;
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const limit = Math.min(
    maxLimit,
    Math.max(
      1,
      Number(searchParams.get("limit") ?? String(defaultLimit)) || defaultLimit,
    ),
  );
  const from = (page - 1) * limit;
  const to = from + limit - 1;
  return { page, limit, from, to };
}
