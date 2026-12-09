import { Suspense } from "react";
import { CrowdUpSkeletonOverlay } from "@/components/ui/CrowdUpLoader";
import { connection } from "next/server";
import { getDashboardProfile } from "@/lib/dashboard/getDashboardProfile";
import { ProfileIdentityForm } from "@/components/dashboard/settings/account/ProfileIdentityForm";
import { LoginSecuritySection } from "@/components/dashboard/settings/account/LoginSecuritySection";
import { NotificationsSection } from "@/components/dashboard/settings/account/NotificationsSection";
import { DangerZoneSection } from "@/components/dashboard/settings/account/DangerZoneSection";

async function AccountSettingsContent() {
  await connection();
  const { user, profile } = await getDashboardProfile();

  const displayName =
    profile?.display_name ?? user?.email?.split("@")[0] ?? "Creator";
  const username = profile?.username ?? "";
  const bio = profile?.bio ?? "";
  const avatarUrl = profile?.avatar_url ?? null;
  const email = user?.email ?? "";
  const isGoogle = !!(
    user?.user_metadata?.provider === "google" ||
    user?.user_metadata?.avatar_url
  );

  return (
    <div className="space-y-5">
      <ProfileIdentityForm
        displayName={displayName}
        username={username}
        bio={bio}
        avatarUrl={avatarUrl}
      />
      <LoginSecuritySection
        email={email}
        loginMethod={isGoogle ? "google" : "email"}
      />
      <NotificationsSection />
      <DangerZoneSection />
    </div>
  );
}

export default function AccountSettingsPage() {
  return (
    <Suspense
      fallback={
        <CrowdUpSkeletonOverlay size={48}>
          <div className="space-y-5">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-xl bg-surface-panel"
              />
            ))}
          </div>
        </CrowdUpSkeletonOverlay>
      }
    >
      <AccountSettingsContent />
    </Suspense>
  );
}
