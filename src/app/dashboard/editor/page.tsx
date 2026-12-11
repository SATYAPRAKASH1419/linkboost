import { Suspense } from "react";
import {
  extractPageConfig,
  getDashboardProfile,
} from "@/server/services/profileService";
import { EditorWorkspace } from "@/features/editor/components/EditorWorkspace";
import { EditorWorkspaceSkeleton } from "@/components/common/DashboardSkeletons";

async function EditorContent() {
  const { user, profile } = await getDashboardProfile();

  const meta = user?.user_metadata ?? {};
  const initialPageConfig = extractPageConfig(profile, meta);

  return (
    <EditorWorkspace
      username={String(profile?.username ?? meta.username ?? "")}
      displayName={String(profile?.display_name ?? meta.display_name ?? "")}
      bio={String(profile?.bio ?? meta.bio ?? "")}
      initialPageConfig={initialPageConfig}
      userPlan="free"
    />
  );
}

export default function PageEditorRoute() {
  return (
    <Suspense fallback={<EditorWorkspaceSkeleton />}>
      <EditorContent />
    </Suspense>
  );
}
