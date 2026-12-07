import { ContactSection } from "@/components/sections/ContactSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Contact Pinnacle Associates | Civil Construction and Interior Execution",
  "Share your civil construction or interior execution brief with Pinnacle Associates. Head office: Yusuf Corner, Godi Road, Dahod.",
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
        title="Tell us about your project."
        description="Share your location, project type, scope, and timeline. We will review the details and get back to you about the next step."
      />
      <ContactSection showMap />
    </>
  );
}
