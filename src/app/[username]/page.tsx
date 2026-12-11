import { Suspense } from "react";
import { CrowdUpLoadingScreen } from "@/components/ui/CrowdUpLoader";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchPublicProfile } from "@/server/services/profileService";
import { buildPublicPageData } from "@/lib/publicPageConfig";
import { PublicProfileView } from "@/features/public-profile/components/PublicProfileView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  const profile = await fetchPublicProfile(username);

  if (!profile) {
    return {
      title: "Page not found | CrowdUp",
    };
  }

  if ((profile as { status?: string | null }).status === "suspended") {
    return {
      title: "Page suspended | CrowdUp",
    };
  }

  const displayName = profile.display_name?.trim() || `@${profile.username}`;
  const description =
    profile.bio?.trim() ||
    `Check out ${displayName}'s links and products on CrowdUp.`;

  return {
    title: `${displayName} (@${profile.username}) | CrowdUp`,
    description,
    openGraph: {
      title: `${displayName} (@${profile.username})`,
      description,
      type: "profile",
    },
  };
}

async function PublicUsernameContent({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const profile = await fetchPublicProfile(username);

  if (!profile) {
    notFound();
  }

  if ((profile as { status?: string | null }).status === "suspended") {
    return (
      <div className="min-h-screen w-full bg-surface-panel flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-2xl bg-surface-card border border-border-subtle p-6 text-center space-y-3 shadow-sm">
          <div className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-sushi-error-bg text-sushi-error">
            Page Suspended
          </div>
          <h1 className="text-xl font-semibold text-text-primary">
            @{profile.username} is unavailable
          </h1>
          <p className="text-sm text-text-secondary">
            This creator page has been suspended by platform moderation for
            violating community guidelines.
          </p>
        </div>
      </div>
    );
  }

  const pageData = buildPublicPageData(profile);

  return <PublicProfileView initialData={pageData} />;
}

export default function PublicUsernamePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  return (
    <Suspense
      fallback={
        <CrowdUpLoadingScreen
          size={64}
          className="min-h-screen w-full bg-[#FAF8F5]"
        />
      }
    >
      <PublicUsernameContent params={params} />
    </Suspense>
  );
}
