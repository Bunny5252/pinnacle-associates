import Image from "next/image";

import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { industrialImages } from "@/lib/data/images";

export function IndustrialStrip() {
  return (
    <section className="border-y border-hairline bg-charcoal">
      <Container className="section-space">
        <Reveal>
          <SectionLabel className="text-off-white/70">Industrial</SectionLabel>
          <h2 className="text-section mt-4 max-w-2xl text-off-white">
            From steel frame to finished shed
          </h2>
          <p className="text-body mt-4 max-w-xl text-sage">
            We used drone surveys and site photographs to track construction
            in the Dahod region, from the first steel columns to the solar
            panels on the roof.
          </p>
        </Reveal>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:mt-10 [&::-webkit-scrollbar]:hidden">
          {industrialImages.map((src, index) => (
            <Reveal key={src} delay={index * 50} className="shrink-0">
              <div className="relative h-48 w-72 overflow-hidden border border-hairline/30 sm:h-56 sm:w-80">
                <Image
                  src={src}
                  alt={`Industrial site photography, image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
