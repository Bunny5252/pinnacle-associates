import { Container } from "@/components/site/Container";
import { PageHero } from "@/components/site/PageHero";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata(
  "Terms of Use",
  "Terms governing use of the Pinnacle Associates website and quote requests.",
  "/terms"
);

export default function TermsPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Terms of Use"
        description="Conditions for using this website and submitting enquiries."
      />
      <section className="bg-white text-charcoal">
        <Container className="section-space max-w-3xl space-y-10 text-base leading-relaxed text-steel-dark">
          <p>
            These terms govern your use of {siteConfig.url.replace(/^https?:\/\//, "")}{" "}
            operated by Pinnacle Associates ({siteConfig.address},{" "}
            {siteConfig.location}). By using this site you agree to these terms
            and our{" "}
            <a href="/privacy" className="link-underline text-charcoal">
              Privacy Policy
            </a>
            .
          </p>

          <div>
            <h2 className="text-display-md text-charcoal">
              Informational content
            </h2>
            <p className="mt-3">
              Project descriptions, process summaries, statistics, and other
              content on this website are for general information only. They do
              not constitute a quotation, offer, warranty, or construction
              contract. Scope, price, and timeline are confirmed only in writing
              after site assessment and agreement between the parties.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">Quote requests</h2>
            <p className="mt-3">
              Submitting the quote form is a request for contact, not a binding
              order. We typically aim to respond within 48 hours but do not
              guarantee a response time. Preliminary estimates are indicative
              until confirmed in a formal proposal or agreement.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">
              Accuracy of information you provide
            </h2>
            <p className="mt-3">
              You represent that information you submit through the form is
              accurate to the best of your knowledge and that you are authorised
              to share it. Do not submit unlawful, confidential third-party, or
              unnecessary sensitive personal data through the website.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">
              Project photos and case studies
            </h2>
            <p className="mt-3">
              Images and project references may show completed work for named or
              unnamed clients. They illustrate past delivery and do not promise
              identical outcomes for future projects. Individual results vary by
              site conditions, scope, and client decisions.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">
              Intellectual property
            </h2>
            <p className="mt-3">
              Site design, text, logos, and photographs are owned by Pinnacle
              Associates or used with permission. You may not copy or reuse them
              for commercial purposes without prior written consent.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">
              Limitation of liability
            </h2>
            <p className="mt-3">
              To the fullest extent permitted by law, Pinnacle Associates is not
              liable for any indirect or consequential loss arising from use of
              this website or reliance on its content. Nothing in these terms
              limits liability that cannot be limited under applicable law.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">
              Governing law
            </h2>
            <p className="mt-3">
              These terms are governed by the laws of India. Courts in Gujarat
              shall have exclusive jurisdiction, subject to any mandatory
              consumer protections that apply.
            </p>
          </div>

          <div>
            <h2 className="text-display-md text-charcoal">Contact</h2>
            <p className="mt-3">
              Questions about these terms:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-underline text-charcoal"
              >
                {siteConfig.email}
              </a>{" "}
              or {siteConfig.phone}.
            </p>
          </div>

          <p className="text-sm">
            Last updated: September 2026.
          </p>
        </Container>
      </section>
    </>
  );
}
