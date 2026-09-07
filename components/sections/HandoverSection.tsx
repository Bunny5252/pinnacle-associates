import Link from "next/link";

import { HandoverFilm } from "@/components/sections/HandoverFilm";
import { InteriorLookbook } from "@/components/sections/InteriorLookbook";
import { Container } from "@/components/site/Container";
import { GsapReveal } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { Button } from "@/components/ui/button";

export function HandoverSection() {
  return (
    <section className="bg-concrete-warm" aria-labelledby="handover-heading">
      <Container className="section-space">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <GsapReveal className="lg:col-span-5">
            <SectionLabel>Handover</SectionLabel>
            <h2
              id="handover-heading"
              className="text-section mt-4 max-w-xl text-charcoal md:mt-5"
            >
              Structure becoming a{" "}
              <em className="font-serif font-medium italic">home</em>.
            </h2>
            <p className="mt-5 max-w-md text-body text-steel-dark md:mt-6">
              After the frame is true, the rooms still have to feel finished —
              light, texture, and the quiet details clients live with every day.
            </p>
            <Button
              render={<Link href="/projects" />}
              variant="default"
              size="lg"
              className="mt-8 shrink-0 self-start md:mt-10"
            >
              View all projects
            </Button>
          </GsapReveal>

          <GsapReveal delay={80} className="lg:col-span-7 lg:flex lg:justify-end">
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
