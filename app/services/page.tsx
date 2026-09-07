import { ServicesScrollFlip } from "@/components/sections/ServicesScrollFlip";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Construction Services — Residential, Commercial & RCC",
  "Residential, commercial, structural RCC, renovation, site supervision, and turnkey construction services across Gujarat.",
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
        title="Residential, commercial, and structural RCC."
        description="Residential, commercial, RCC, renovation, site supervision, and turnkey delivery — led by civil engineers on site. Scope, timeline, and site accountability agreed before work starts."
      />
      <ServicesScrollFlip hideCta />
    </>
  );
}
