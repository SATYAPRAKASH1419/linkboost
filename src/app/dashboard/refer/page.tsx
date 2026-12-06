import { Suspense } from "react";
import { CrowdUpSkeletonOverlay } from "@/components/ui/CrowdUpLoader";
import { connection } from "next/server";
import { getDashboardProfile } from "@/lib/dashboard/getDashboardProfile";
import { ReferWorkspace } from "@/components/dashboard/refer/ReferWorkspace";

async function ReferContent() {
  await connection();
  const { user, profile } = await getDashboardProfile();
  const meta = user?.user_metadata ?? {};
  const username = String(profile?.username ?? meta.username ?? "");

  return <ReferWorkspace username={username} />;
}

export default function ReferAndEarnPage() {
  return (
    <Suspense
      fallback={
        <CrowdUpSkeletonOverlay size={48} className="max-w-4xl">
          <div className="space-y-6 animate-pulse">
            <div className="h-56 rounded-2xl border border-border-subtle bg-surface-card" />
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="h-48 rounded-2xl border border-border-subtle bg-surface-card" />
              <div className="h-48 rounded-2xl border border-border-subtle bg-surface-card" />
            </div>
          </div>
        </CrowdUpSkeletonOverlay>
      }
    >
      <ReferContent />
    </Suspense>
  );
}
