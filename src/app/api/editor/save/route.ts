import { apiError, apiOk, parseJsonBody } from "@/lib/http";
import { saveOrPublishPageConfig } from "@/server/services/editorService";
import { saveEditorPageSchema } from "@/server/validators/editor";

export async function POST(request: Request) {
  const bodyResult = await parseJsonBody(
    request,
    saveEditorPageSchema,
    "Invalid editor save payload.",
  );
  if (!bodyResult.ok) return bodyResult.response;

  const result = await saveOrPublishPageConfig(bodyResult.data);
  if (!result.ok) {
    return apiError(result.code, result.message, result.status);
  }

  return apiOk({ data: result });
}
