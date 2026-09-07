import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { SitePhoto } from "@/components/site/SitePhoto";
import { credibilityItems } from "@/lib/data/credibility";
import { siteImages } from "@/lib/data/images";
import { cn } from "@/lib/utils";

export function AboutSection({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="about" className="bg-white">
      <Container className="section-space">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative lg:col-span-5">
            <Reveal>
              <div className="relative">
                <SitePhoto
                  src={siteImages.aboutPrimary}
                  alt="Pinnacle Associates site supervision"
                  aspect="4/5"
                  className="w-[88%]"
                  scrim={false}
                />
                <div className="absolute -bottom-6 right-0 w-[62%] border border-hairline bg-concrete-soft p-2 sm:-bottom-8">
                  <SitePhoto
                    src={siteImages.aboutSecondary}
                    alt="Pinnacle Associates construction project"
                    aspect="16/9"
                    scrim={false}
                  />
                </div>
                <div className="absolute left-0 top-6 border border-hairline bg-charcoal px-3 py-2">
                  <p className="label-mono text-off-white">9 Years On Site</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            {showHeader ? (
              <Reveal>
                <SectionLabel>About</SectionLabel>
                <h2 className="text-section mt-4 max-w-2xl text-charcoal">
                  Two engineers. One standard.
                </h2>
              </Reveal>
            ) : null}

            <Reveal delay={showHeader ? 80 : 0}>
              <div
                className={cn(
                  "max-w-2xl space-y-4 text-body text-steel-dark",
                  showHeader ? "mt-6" : "mt-0"
                )}
              >
                <p>
                  Pinnacle Associates was founded in 2017 by two B.Tech civil
                  engineers, with head office in Dahod. Both partners still
                  supervise every site personally — from RCC structural work and
                  commercial towers to residential handover across Gujarat.
                </p>
                <p>
                  Structural quality is treated as a daily discipline. Site
                  execution is closely supervised, quality checks are staged, and
                  delivery is managed directly from foundation through handover.
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <ul className="mt-10 divide-y divide-hairline border-y border-hairline">
                {credibilityItems.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <span className="text-base font-medium text-charcoal">
                      {item.title}
                    </span>
                    {item.detail ? (
                      <span className="label-mono text-steel-dark">
                        {item.detail}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
