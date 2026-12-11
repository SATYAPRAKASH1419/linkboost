import type { Metadata } from "next";
import { STRINGS } from "@/constants/strings";
import { AboutView } from "@/features/landing/components/AboutView";
import { FinalCta } from "@/features/landing/components/FinalCta";

export const metadata: Metadata = {
  title: STRINGS.meta.aboutTitle,
  description: STRINGS.meta.aboutDescription,
};

export default function AboutPage() {
  return (
    <>
      <AboutView />
      <FinalCta />
    </>
  );
}
