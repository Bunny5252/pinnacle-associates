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
            <SectionLabel>The Pinnacle approach</SectionLabel>
            <p className="mt-6 max-w-md text-body text-steel-dark">
              Pinnacle Associates is a civil construction and interior
              execution firm based in Dahod. Since 2017, we have helped
              residential and commercial clients move from an initial idea to
              a completed, considered space.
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
              One team for every stage of the project.
            </h2>
            <p className="text-lede mt-6 max-w-2xl text-charcoal md:mt-8">
              We bring structure, construction, interiors, and handover
              together. This keeps decisions connected, communication clear,
              and the finished space easy to use.
            </p>
          </GsapReveal>
        </div>
      </Container>
    </section>
  );
}
