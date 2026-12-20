import { AboutSection } from "@/components/sections/AboutSection";
import { IndustrialStrip } from "@/components/sections/IndustrialStrip";
import { TeamSection } from "@/components/sections/TeamSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "About Pinnacle Associates | Dahod Civil & Interiors",
  "A Dahod civil construction and interiors firm since 2017. Meet the engineers behind the work.",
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
        title="Civil engineering, from planning to execution."
        description="Founded in 2017 at Yusuf Corner. Homes, towers, and interiors delivered by engineers who stay on the work."
      />
      <AboutSection showHeader={false} />
      <TeamSection />
      <IndustrialStrip />
    </>
  );
}
