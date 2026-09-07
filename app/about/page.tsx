import { AboutSection } from "@/components/sections/AboutSection";
import { IndustrialStrip } from "@/components/sections/IndustrialStrip";
import { TeamSection } from "@/components/sections/TeamSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "About Us — Partners Accountable on Every Site",
  "Meet Pinnacle Associates — civil engineering partners delivering residential, commercial, and RCC projects across Gujarat. Founded in 2017; head office in Dahod.",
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
        title="Partners accountable on every site."
        description="Two B.Tech civil engineers — personally accountable from structural RCC through handover across Gujarat."
      />
      <AboutSection showHeader={false} />
      <TeamSection />
      <IndustrialStrip />
    </>
  );
}
