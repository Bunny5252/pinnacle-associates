import Image from "next/image";

import { Container } from "@/components/site/Container";
import { GsapReveal } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { aboutTeaserImage } from "@/lib/data/editorial";

export function AboutTeaser() {
  return (
    <section className="relative z-10 bg-white">
      <Container className="section-space">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-end">
          <GsapReveal className="lg:col-span-5">
            <SectionLabel>Why Pinnacle</SectionLabel>
            <p className="mt-6 max-w-md text-body text-steel-dark">
              Pinnacle Associates is a partner-led civil contracting firm. Two
              engineers stay on site through execution — residential, commercial,
              and structural RCC work from footing to handover, with projects
              delivered across Gujarat.
            </p>
            <div className="relative mt-10 aspect-[4/5] w-full max-w-md overflow-hidden border border-hairline bg-concrete-soft lg:mt-12">
              <Image
                src={aboutTeaserImage.src}
                alt={aboutTeaserImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 28rem"
                className="object-cover"
              />
            </div>
          </GsapReveal>

          <GsapReveal delay={100} className="lg:col-span-7">
            <h2 className="text-section max-w-3xl text-charcoal">
              Built to endure — on structure and on schedule.
            </h2>
            <p className="text-lede mt-6 max-w-2xl text-charcoal md:mt-8">
              We are civil engineers first. That means RCC work, staged quality
              checks, and site supervision handled directly by the partners —
              not delegated to a site office you never meet.
            </p>
            <p className="mt-6 max-w-xl text-sm font-medium tracking-[-0.01em] text-steel-dark md:mt-8 md:text-base">
              Two civil engineers. One standard. Partners accountable from
              foundation to handover.
            </p>
          </GsapReveal>
        </div>
      </Container>
    </section>
  );
}
