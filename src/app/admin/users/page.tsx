import { Suspense } from "react";
import { CrowdUpSkeletonOverlay } from "@/components/ui/CrowdUpLoader";
import { AdminUsersClient } from "@/features/admin/components/AdminUsersClient";

async function UsersContent({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const initialStatus =
    params.status === "active" || params.status === "suspended"
      ? params.status
      : "all";

  return <AdminUsersClient initialStatus={initialStatus} />;
}

export default function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
          Creators &amp; Plans
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Search creator accounts, adjust subscription plans, and suspend or
          restore public pages.
        </p>
      </div>
      <Suspense
        fallback={
          <CrowdUpSkeletonOverlay size={44}>
            <div className="h-64 rounded-2xl bg-surface-card border border-border-subtle animate-pulse" />
          </CrowdUpSkeletonOverlay>
        }
      >
        <UsersContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
