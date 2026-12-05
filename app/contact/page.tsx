import { ContactSection } from "@/components/sections/ContactSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Contact Pinnacle Associates | Quote Request",
  "Request a construction quote from Pinnacle Associates by email or form. Head office: Yusuf Corner, Godi Road, Dahod.",
  "/contact"
);

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <PageHero
        label="Contact"
        title="Request a construction quote."
        description="Share your plot location, project type, and timeline. We typically respond within 48 hours with a site visit and preliminary estimate. Head office: Yusuf Corner, Godi Road, Dahod."
      />
      <ContactSection showMap />
    </>
  );
}
