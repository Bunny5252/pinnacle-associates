"use client";

import { CountUp } from "@/components/site/CountUp";
import { Container } from "@/components/site/Container";
import { GsapReveal, GsapRevealBatch } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { stats } from "@/lib/data/stats";

export function StatsStrip() {
  return (
    <section className="bg-white">
      <Container className="section-space">
        <GsapReveal>
          <SectionLabel>By the numbers</SectionLabel>
          <h2 className="text-section mt-5 max-w-3xl text-charcoal">
            Scale you can verify.
          </h2>
          <p className="mt-4 max-w-xl text-body text-steel-dark">
            A compact team, nearly a decade of delivery, and a clear set of
            service lines. The figures below are the short version.
          </p>
        </GsapReveal>

        <GsapRevealBatch className="mt-10 flex flex-col gap-10 md:mt-12 md:gap-12">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="gsap-reveal-item reveal-hidden grid gap-4 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:items-start sm:gap-12 lg:grid-cols-[minmax(0,11rem)_minmax(0,18rem)_minmax(0,1fr)] lg:gap-14"
            >
              <p className="text-stat-numeral text-charcoal">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-xl font-medium tracking-[-0.02em] text-charcoal md:text-2xl">
                {stat.title}
              </p>
              <p className="max-w-md text-sm leading-relaxed text-steel-dark md:text-base lg:pt-1">
                {stat.description}
              </p>
            </div>
          ))}
        </GsapRevealBatch>
      </Container>
    </section>
  );
}
