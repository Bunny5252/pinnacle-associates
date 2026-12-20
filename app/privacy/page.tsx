import { Container } from "@/components/site/Container";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata(
  "Privacy Policy",
  "How Pinnacle Associates handles personal information submitted through this website.",
  "/privacy"
);

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Privacy Policy"
        description="How we handle information you share with us."
      />
      <section className="bg-ivory text-charcoal">
        <Container className="section-space max-w-3xl space-y-10 text-base leading-relaxed text-steel-dark">
          <p>
            Pinnacle Associates (&ldquo;we&rdquo;, &ldquo;us&rdquo;), a civil
            engineering and construction firm based at {siteConfig.address},{" "}
            {siteConfig.location}, operates{" "}
            {siteConfig.url.replace(/^https?:\/\//, "")}. This policy explains
            what personal information we collect through this website and how we
            use it under applicable Indian law, including the Digital Personal
            Data Protection Act, 2023 (DPDP Act).
          </p>

          <div>
            <h2 className="text-display-md text-charcoal">What we collect</h2>
            <p className="mt-3">
              When you submit the quote request form, we collect your name,
              email address, project type, optional budget note, and the message
              you write about your project. We may also receive technical details
              such as your IP address for basic rate limiting and abuse
              prevention. We do not use your enquiry for marketing beyond
              responding to that request unless you separately agree.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">Why we collect it</h2>
            <p className="mt-3">
              We use this information only to respond to your enquiry, schedule
              a site visit, and prepare a preliminary estimate. We do not sell
              your personal information.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">Who sees it</h2>
            <p className="mt-3">
              Enquiry details are reviewed by Pinnacle Associates in{" "}
              {siteConfig.location}. Processors that may handle
              data on our behalf include our website hosting provider (for
              example Vercel or Netlify, depending on deployment) and, when
              email delivery is enabled, an email delivery provider. The contact
              page uses Google Maps or a mobile map from OpenStreetMap.
              The map provider may receive your IP address when the map loads.
              See the{" "}
              <a
                href="https://osmfoundation.org/wiki/Privacy_Policy"
                target="_blank"
                rel="noreferrer"
                className="link-underline text-charcoal"
              >
                OpenStreetMap Foundation Privacy Policy
              </a>{" "}
              and{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noreferrer"
                className="link-underline text-charcoal"
              >
                Google&apos;s Privacy Policy
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">
              Cross-border processing
            </h2>
            <p className="mt-3">
              Our hosting or email providers may process data on servers outside
              India. Where that happens, we rely on providers that apply
              appropriate security safeguards consistent with our purposes
              above.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">Retention</h2>
            <p className="mt-3">
              We keep unconverted enquiry records for up to 24 months, then
              delete or anonymise them unless a longer period is required for an
              active project discussion or legal obligation. IP addresses used
              for rate limiting are retained only as needed for abuse
              prevention.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">Security</h2>
            <p className="mt-3">
              We apply reasonable security practices for a marketing site,
              including HTTPS in transit, input validation on form submissions,
              rate limiting, and access limited to the Pinnacle team who need to
              respond to enquiries. No method of transmission or storage is fully
              secure; please avoid sending unnecessary sensitive documents
              through the quote form.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">Cookies</h2>
            <p className="mt-3">
              This site uses only cookies or similar storage that are necessary
              for the website to function. We do not run advertising trackers on
              this site. The embedded Google Maps iframe on the contact page may
              set its own cookies under Google&apos;s policies.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">Your rights</h2>
            <p className="mt-3">
              You may request access to, correction of, or erasure of your
              enquiry data, or withdraw consent for further processing of that
              enquiry (except where we must retain records for legal reasons).
              Email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-underline text-charcoal"
              >
                {siteConfig.email}
              </a>{" "}
              with the subject line &ldquo;Privacy request&rdquo;. We aim to
              respond within 15 business days.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">
              Grievance redressal
            </h2>
            <p className="mt-3">
              For privacy complaints related to this website, contact our
              grievance contact at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-underline text-charcoal"
              >
                {siteConfig.email}
              </a>
              . If you are not satisfied with our response, you may escalate to
              the Data Protection Board of India as provided under the DPDP Act.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">Updates</h2>
            <p className="mt-3">
              We may update this policy as our practices or legal requirements
              change. The version on this page is the current one.
            </p>
          </div>

          <p className="text-sm">
            Last updated: September 2026. Office: {siteConfig.address},{" "}
            {siteConfig.location}.
          </p>
        </Container>
      </section>
    </>
  );
}
