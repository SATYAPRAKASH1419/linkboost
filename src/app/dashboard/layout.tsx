import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getDashboardProfile } from "@/lib/dashboard/getDashboardProfile";
import { DashboardShell } from "@/components/dashboard/shell/DashboardShell";
import { DashboardShellSkeleton } from "@/components/dashboard/shell/DashboardSkeletons";
import type { DashboardUser } from "@/lib/constants/dashboard";

async function DashboardLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  const { user, profile } = await getDashboardProfile();

  if (!user) {
    redirect("/login");
  }

  const meta = user.user_metadata;
  const onboardingCompleted = Boolean(
    profile?.onboarding_completed ?? meta.onboarding_completed,
  );

  if (!onboardingCompleted) {
    redirect("/signup?step=onboarding");
  }

  const dashboardUser: DashboardUser = {
    id: user.id,
    email: user.email,
    username: String(profile?.username ?? meta.username ?? ""),
    displayName: String(profile?.display_name ?? meta.display_name ?? ""),
    avatarUrl: profile?.avatar_url ?? null,
    plan: "free",
  };

  return <DashboardShell user={dashboardUser}>{children}</DashboardShell>;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<DashboardShellSkeleton />}>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}
