import { ServicesScrollFlip } from "@/components/sections/ServicesScrollFlip";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Construction Services | Residential, RCC & Interiors",
  "Residential and commercial builds, structural RCC, renovation, site supervision, and turnkey handover from Pinnacle Associates.",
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
        title="Clear scope. Honest pricing."
        description="Six service lines. Tell us the package you need and we price the work before excavation starts."
      />
      <ServicesScrollFlip hideCta />
    </>
  );
}
