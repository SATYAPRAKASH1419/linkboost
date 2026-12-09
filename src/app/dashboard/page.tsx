import { Suspense } from "react";
import { connection } from "next/server";
import {
  extractPageConfig,
  getDashboardProfile,
} from "@/lib/dashboard/getDashboardProfile";
import { DashboardHome } from "@/components/dashboard/home/DashboardHome";
import { DashboardHomeSkeleton } from "@/components/dashboard/shell/DashboardSkeletons";
import { buildPublicPageData } from "@/lib/publicPageConfig";

async function DashboardHomeContent() {
  await connection();
  const { user, profile } = await getDashboardProfile();

  const meta = user?.user_metadata ?? {};
  const username = String(profile?.username ?? meta.username ?? "");
  const displayName = String(profile?.display_name ?? meta.display_name ?? "");
  const bio = String(profile?.bio ?? meta.bio ?? "");
  const avatarUrl =
    profile?.avatar_url ??
    (typeof meta.avatar_url === "string" ? meta.avatar_url : null);

  const pageData = buildPublicPageData({
    username,
    display_name: displayName,
    bio,
    social_links: profile?.social_links ?? null,
    store_items: profile?.store_items ?? null,
    page_config: extractPageConfig(profile, meta),
  });

  const activeBlocks = pageData.blocks.filter(
    (b) => b.enabled && b.type !== "header",
  );
  const hasLeadMagnet = pageData.blocks.some(
    (b) =>
      b.enabled &&
      (b.kind === "pdf_display" ||
        b.kind === "digital_product" ||
        b.kind === "email_signup"),
  );

  return (
    <DashboardHome
      username={username}
      displayName={pageData.headerBio.displayName || displayName}
      bio={pageData.headerBio.bio || bio}
      avatarUrl={pageData.headerBio.avatarUrl ?? avatarUrl}
      plan="free"
      blockCount={activeBlocks.length}
      socialCount={
        pageData.socials.filter((s) => s.enabled && Boolean(s.url?.trim()))
          .length
      }
      hasLeadMagnet={hasLeadMagnet}
      hasSavedConfig={pageData.hasSavedConfig}
      pageData={pageData}
    />
  );
}

export default function DashboardHomePage() {
  return (
    <Suspense fallback={<DashboardHomeSkeleton />}>
      <DashboardHomeContent />
    </Suspense>
  );
}
