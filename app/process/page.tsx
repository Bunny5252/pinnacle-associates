import { ProcessSection } from "@/components/sections/ProcessSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Our Construction Process — Site to Handover",
  "Our four-stage construction process — consultation, planning, supervised execution, and handover.",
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
        title="From consultation to handover."
        description="Consultation, planning, partner-led execution, and documented handover — so quality, timelines, and accountability stay visible."
      />
      <ProcessSection />
    </>
  );
}
