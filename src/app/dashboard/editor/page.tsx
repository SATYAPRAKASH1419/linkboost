import { Suspense } from "react";
import {
  extractPageConfig,
  getDashboardProfile,
} from "@/lib/dashboard/getDashboardProfile";
import { EditorWorkspace } from "@/components/dashboard/editor/EditorWorkspace";
import { EditorWorkspaceSkeleton } from "@/components/dashboard/shell/DashboardSkeletons";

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
