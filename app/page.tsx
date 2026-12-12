import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ContactCta } from "@/components/sections/ContactCta";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HandoverSection } from "@/components/sections/HandoverSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesScrollFlip } from "@/components/sections/ServicesScrollFlip";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata(
  "Civil Construction and Interiors in Dahod, Gujarat",
  siteConfig.description,
  "/"
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutTeaser />
      <StatsStrip />
      <FeaturedProjects />
      <HandoverSection />
      <ServicesScrollFlip />
      {/* Testimonials gated until client-confirmed quotes are available */}
      <ContactCta />
    </>
  );
}
