import Link from "next/link";

import { Container } from "@/components/site/Container";
import { GsapReveal } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data/services";

export function ServicesPreview() {
  const preview = services.slice(0, 3);

  return (
    <section className="bg-[#151717] text-white">
      <Container className="section-space">
        <GsapReveal>
          <SectionLabel className="text-white/45">Services</SectionLabel>
          <h2 className="text-section mt-5 max-w-3xl text-white">
            Construction services we deliver.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/55">
            Residential builds, commercial towers, structural RCC, renovation,
            site supervision, and turnkey delivery.
          </p>
        </GsapReveal>

        <div className="mt-10 divide-y divide-[#383a3a] border-y border-[#383a3a] md:mt-12">
          {preview.map((service, index) => (
            <GsapReveal key={service.id} delay={index * 60}>
              <article className="group grid gap-3 py-7 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1a1c1c] sm:grid-cols-[5rem_1fr] sm:gap-8 sm:py-8 lg:grid-cols-[6rem_minmax(0,1fr)_14rem] lg:py-10">
                <p className="label-mono text-white/40">{service.number}</p>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-white md:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55 md:text-base">
                    {service.description}
                  </p>
                </div>
                <div className="flex items-end sm:justify-end">
                  <Link
                    href="/services"
                    className="text-sm font-medium text-white/40 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-white"
                  >
                    Learn more →
                  </Link>
                </div>
              </article>
            </GsapReveal>
          ))}
        </div>

        <GsapReveal className="mt-12" delay={120}>
          <Button
            render={<Link href="/services" />}
            className="border-white/40 bg-transparent text-white hover:bg-white hover:text-[#151717]"
          >
            All services
          </Button>
        </GsapReveal>
      </Container>
    </section>
  );
}
