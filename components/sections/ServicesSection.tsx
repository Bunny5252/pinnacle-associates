import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/site/Container";
import { GsapReveal } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { services } from "@/lib/data/services";
import { cn } from "@/lib/utils";

export function ServicesSection() {
  return (
    <section id="services" className="bg-white">
      <Container className="section-space">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <GsapReveal className="lg:col-span-4">
            <SectionLabel>Services</SectionLabel>
            <h2 className="text-section mt-5 max-w-sm text-charcoal">
              Construction capability across every project type.
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-steel-dark">
              From residential handover to commercial towers and structural RCC
              — each service is delivered with the same site discipline and
              partner accountability.
            </p>
          </GsapReveal>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-hairline border-y border-hairline">
              {services.map((service, index) => (
                <GsapReveal key={service.id} delay={index * 50} as="li">
                  <article
                    className={cn(
                      "group cursor-pointer transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#f1f1f1]",
                      service.indent ? "pl-6 sm:pl-10" : "pl-0"
                    )}
                  >
                    <div className="flex items-start justify-between gap-6 py-7 sm:py-8">
                      <div className="min-w-0 flex-1">
                        <p className="label-mono text-steel-dark">
                          {service.number}
                        </p>
                        <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-charcoal sm:text-2xl">
                          {service.title}
                        </h3>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-steel-dark md:text-base">
                          {service.description}
                        </p>
                      </div>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-1 size-5 shrink-0 text-steel-dark transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-charcoal"
                      />
                    </div>
                  </article>
                </GsapReveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
