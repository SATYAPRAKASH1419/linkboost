import { apiError, apiOk } from "@/lib/http";
import { requireAdminApi } from "@/server/services/adminService";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { supabaseAdmin } = auth;

  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("id, username, active_version_id, schema_version, published_at")
    .eq("id", id)
    .maybeSingle();

  if (profileError) {
    return apiError("DB_ERROR", profileError.message, 500);
  }
  if (!profile) {
    return apiError("NOT_FOUND", "Page/profile not found.", 404);
  }

  const { data: versions, error: versionsError } = await supabaseAdmin
    .from("page_versions")
    .select(
      "id, version_number, schema_version, source, created_by, note, created_at, config_snapshot",
    )
    .eq("profile_id", id)
    .order("version_number", { ascending: false })
    .limit(50);

  if (versionsError) {
    return apiError("DB_ERROR", versionsError.message, 500);
  }

  return apiOk({
    data: {
      profile,
      versions: versions ?? [],
    },
  });
}
