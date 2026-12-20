"use client";

import { CountUp } from "@/components/site/CountUp";
import { Container } from "@/components/site/Container";
import { GsapReveal, GsapRevealBatch } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { stats } from "@/lib/data/stats";

export function StatsStrip() {
  return (
    <section className="bg-ivory">
      <Container className="pt-5 pb-16 md:pt-8 md:pb-[6.5rem]">
        <GsapReveal>
          <SectionLabel>By the numbers</SectionLabel>
          <h2 className="text-section mt-5 max-w-3xl text-charcoal">
            A dedicated civil engineering team. Real years on site.
          </h2>
          <p className="mt-4 max-w-xl text-body text-olive">
            Engineers who still show up for pours, finishes, and client
            walkthroughs.
          </p>
        </GsapReveal>

        <GsapRevealBatch className="mt-10 flex flex-col gap-10 md:mt-12 md:gap-12">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="gsap-reveal-item reveal-hidden grid gap-3 sm:grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] sm:items-start sm:gap-8"
            >
              <p className="text-stat-numeral text-numeral">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <div className="max-w-xl sm:pt-2">
                <p className="text-xl font-medium tracking-[-0.02em] text-charcoal md:text-2xl">
                  {stat.title}
                </p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-olive md:text-base">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </GsapRevealBatch>
      </Container>
    </section>
  );
}
