import { ProcessSection } from "@/components/sections/ProcessSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Construction Process | Consultation to Handover",
  "Four stages: consultation, planning, execution, and handover. Written scope and timelines before breaking ground.",
  "/process"
);

export default function ProcessPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
        ]}
      />
      <PageHero
        label="Process"
        title="How a project moves."
        description="Consultation, planning, execution, and handover. Each stage has a clear output before the next one begins."
      />
      <ProcessSection />
    </>
  );
}
