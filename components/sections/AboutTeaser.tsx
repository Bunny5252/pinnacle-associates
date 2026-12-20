import Image from "next/image";

import { Container } from "@/components/site/Container";
import { SectionLabel } from "@/components/site/SectionLabel";

export function AboutTeaser() {
  return (
    <section className="relative z-10 bg-sage">
      <Container className="pt-6 pb-5 md:pt-10 md:pb-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionLabel>About Pinnacle Associates</SectionLabel>
            <h2 className="mt-4 text-[clamp(2rem,3.3vw,3.5rem)] leading-tight font-semibold tracking-tight text-balance text-charcoal">
              Building with Precision. Engineering with Excellence.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed font-medium text-olive">
              <p>
                Pinnacle Associates is a professional engineering consultancy
                delivering reliable, innovative and practical solutions in civil
                engineering, structural design and construction management.
              </p>
              <p>
                Our expertise spans structural engineering, architectural
                planning, industrial structures and on-site supervision,
                transforming ideas into safe, functional and sustainable structures.
              </p>
              <p>
                From initial concept to final execution, we combine technical
                precision, thoughtful planning and uncompromising quality to meet
                our clients&apos; expectations and engineering standards.
              </p>
              <p className="font-semibold text-charcoal">
                Our commitment is simple: Quality Engineering, Practical Solutions
                and Lasting Relationships.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-concrete-soft lg:col-span-6 lg:aspect-auto lg:min-h-full lg:self-stretch">
            <Image
              src="/images/projects/hakimi-504-01.jpg"
              alt="Hakimi Tower Flat 504 living room with an arched feature wall"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
