import { Container } from "@/components/site/Container";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { siteConfig } from "@/lib/site";

type ContactSectionProps = {
  showMap?: boolean;
};

export function ContactSection({ showMap = false }: ContactSectionProps) {
  return (
    <section className="bg-white text-charcoal">
      <Container className="section-space">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel>Contact</SectionLabel>
              <h2 className="text-section mt-5">
                Request a site visit.
              </h2>
              <p className="mt-5 max-w-md text-body text-steel-dark">
                Send your project scope and we&apos;ll typically respond within
                48 hours with a site visit and preliminary estimate.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <dl className="mt-12 space-y-8">
                <div>
                  <dt className="text-sm text-steel-dark">Hussain Kaydawala</dt>
                  <dd className="mt-2">
                    <a
                      href={siteConfig.phoneHref}
                      className="link-underline cursor-pointer text-lg font-medium tracking-[-0.01em] text-charcoal"
                    >
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-steel-dark">Talib Jiniya</dt>
                  <dd className="mt-2">
                    <a
                      href={siteConfig.phoneSecondaryHref}
                      className="link-underline cursor-pointer text-lg font-medium tracking-[-0.01em] text-charcoal"
                    >
                      {siteConfig.phoneSecondary}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-steel-dark">Email</dt>
                  <dd className="mt-2">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="link-underline cursor-pointer text-lg font-medium tracking-[-0.01em] text-charcoal"
                    >
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-steel-dark">Office</dt>
                  <dd className="mt-2 text-base font-medium text-charcoal">
                    {siteConfig.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={120}>
            <QuoteForm />
          </Reveal>
        </div>

        {showMap ? (
          <Reveal className="mt-16" delay={80}>
            <div className="overflow-hidden border border-hairline">
              <iframe
                title="Pinnacle Associates office location"
                src={siteConfig.mapEmbedUrl}
                className="h-72 w-full sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
