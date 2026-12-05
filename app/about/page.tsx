import { AboutSection } from "@/components/sections/AboutSection";
import { IndustrialStrip } from "@/components/sections/IndustrialStrip";
import { TeamSection } from "@/components/sections/TeamSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "About Pinnacle Associates | Dahod Civil Contractors",
  "Pinnacle Associates is a Dahod-based civil contracting firm founded in 2017. Meet the civil and structural engineers behind the work.",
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
        title="A Dahod firm built around civil engineering."
        description="Founded in 2017. Head office on Godi Road. Residential, commercial, and structural packages across Gujarat."
      />
      <AboutSection showHeader={false} />
      <TeamSection />
      <IndustrialStrip />
    </>
  );
}
