import { ServicesScrollFlip } from "@/components/sections/ServicesScrollFlip";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Civil Construction and Interior Services | Pinnacle Associates",
  "Civil construction, structural and RCC work, interior execution, renovation, site supervision, and turnkey handover from Pinnacle Associates.",
  "/services"
);

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <PageHero
        label="Services"
        title="Construction and interiors, handled together."
        description="We handle the main stages of a project, from foundations and RCC frames to interior finishes and handover."
      />
      <ServicesScrollFlip hideCta />
    </>
  );
}
