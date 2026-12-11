import {
  AnnouncementBar,
  SiteHeader,
} from "@/features/landing/components/SiteHeader";
import { SiteFooter } from "@/features/landing/components/SiteFooter";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
