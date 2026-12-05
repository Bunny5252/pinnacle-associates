import { ServicesScrollFlip } from "@/components/sections/ServicesScrollFlip";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Construction Services | Residential, Commercial & RCC",
  "Residential construction, commercial projects, structural RCC, renovation, site supervision, and turnkey management from Pinnacle Associates.",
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
        title="What we take on."
        description="Six service lines with clear scope. Tell us the package you need and we will price the work before excavation starts."
      />
      <ServicesScrollFlip hideCta />
    </>
  );
}
