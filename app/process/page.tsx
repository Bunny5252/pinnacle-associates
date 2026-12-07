import { ProcessSection } from "@/components/sections/ProcessSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Our Process | Planning to Turnkey Handover",
  "A four-stage process for civil construction, interior execution, and turnkey handover, from the first discussion through completion.",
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
        title="How we work."
        description="We move through consultation, planning, execution, and handover so the work and decisions stay clear at each stage."
      />
      <ProcessSection />
    </>
  );
}
