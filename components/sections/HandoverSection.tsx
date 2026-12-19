import Link from "next/link";

import { HandoverFilm } from "@/components/sections/HandoverFilm";
import { InteriorLookbook } from "@/components/sections/InteriorLookbook";
import { Container } from "@/components/site/Container";
import { GsapReveal } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { Button } from "@/components/ui/button";

export function HandoverSection() {
  return (
    <section className="bg-sage" aria-labelledby="handover-heading">
      <Container className="section-space">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,598px)] lg:gap-14 xl:gap-16">
          <GsapReveal className="max-w-xl">
            <SectionLabel>Handover</SectionLabel>
            <h2
              id="handover-heading"
              className="text-section mt-4 text-charcoal md:mt-5"
            >
              Rooms that feel{" "}
              <em className="font-serif font-medium italic">finished</em>.
            </h2>
            <div className="mt-5 space-y-4 text-body text-olive md:mt-6">
              <p>
                The last stretch is quieter than the pour, and just as visible.
                We check the light, the joinery, the tile lines, and the small
                things a family notices on the first evening in the room.
              </p>
              <p>
                At Hakimi Tower we fitted two flats, including the arched
                feature walls and bedroom woodwork in 504. The film here is a
                short walk through a living room after that kind of interior
                work.
              </p>
              <p>
                Before the keys change hands we walk the snags with the client,
                leave a note of what is done, and stay available for the agreed
                defects period.
              </p>
            </div>
            <Button
              render={<Link href="/projects" />}
              variant="default"
              size="lg"
              className="mt-8 shrink-0 self-start md:mt-10"
            >
              View all projects
            </Button>
          </GsapReveal>

          <GsapReveal delay={80} className="w-full lg:justify-self-end">
            <HandoverFilm />
          </GsapReveal>
        </div>

        <GsapReveal delay={120}>
          <InteriorLookbook />
        </GsapReveal>
      </Container>
    </section>
  );
}
