import { AboutSection } from "@/components/sections/AboutSection";
import { IndustrialStrip } from "@/components/sections/IndustrialStrip";
import { TeamSection } from "@/components/sections/TeamSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "About Pinnacle Associates | Civil Construction and Interior Execution",
  "Pinnacle Associates is a civil construction and interior execution firm based in Dahod. Meet the team behind the work.",
  "/about"
);

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <PageHero
        label="About"
        title="Construction and interiors, handled together."
        description="Founded in 2017, Pinnacle Associates works on civil construction, structural and RCC work, interior execution, and turnkey handover from its Dahod office."
      />
      <AboutSection showHeader={false} />
      <TeamSection />
      <IndustrialStrip />
    </>
  );
}
