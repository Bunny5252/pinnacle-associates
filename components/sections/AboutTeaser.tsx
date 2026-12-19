import Image from "next/image";

import { Container } from "@/components/site/Container";
import { SectionLabel } from "@/components/site/SectionLabel";

export function AboutTeaser() {
  return (
    <section className="relative z-10 bg-white">
      <Container className="pt-6 pb-5 md:pt-10 md:pb-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionLabel>About Pinnacle Associates</SectionLabel>
            <h2 className="text-section mt-4 max-w-xl text-charcoal">
              We&apos;ve been building in Dahod since 2017.
            </h2>
            <div className="mt-5 max-w-xl space-y-4 text-body text-steel-dark md:mt-6">
              <p>
                We&apos;re a team of three engineers. Sometimes we start with an
                empty plot, as we did for the Bhatiyawala family. We built their
                home from the foundations up.
              </p>
              <p>
                Other times, the walls are already there. At Hakimi Tower, we
                fitted out two flats, including the arched feature walls and
                bedroom woodwork in Flat 504.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-concrete-soft lg:col-span-6 lg:aspect-[5/4]">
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
