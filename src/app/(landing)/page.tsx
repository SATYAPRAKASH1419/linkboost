import { AudienceGrid } from "@/features/landing/components/AudienceGrid";
import { CreatorMarquee } from "@/features/landing/components/CreatorMarquee";
import { Faq } from "@/features/landing/components/Faq";
import { FeatureSections } from "@/features/landing/components/FeatureSections";
import { FinalCta } from "@/features/landing/components/FinalCta";
import { Hero } from "@/features/landing/components/Hero";
import { HowItWorks } from "@/features/landing/components/HowItWorks";
import { PlatformsSection } from "@/features/landing/components/PlatformsSection";
import { Pricing } from "@/features/landing/components/Pricing";
import { Testimonials } from "@/features/landing/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <CreatorMarquee />
      <AudienceGrid />
      <PlatformsSection />
      <HowItWorks />
      <FeatureSections />
      <Pricing />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
