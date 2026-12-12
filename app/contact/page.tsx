import { ContactSection } from "@/components/sections/ContactSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Contact Pinnacle Associates | Quote Request",
  "Share your plot, scope, and timeline with Pinnacle Associates. Head office: Yusuf Corner, Godi Road, Dahod.",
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
        title="Tell us about the site."
        description="Location, project type, and timeline. We typically respond within 48 hours with a visit and a preliminary estimate. Head office: Yusuf Corner, Godi Road, Dahod."
      />
      <ContactSection showMap />
    </>
  );
}
