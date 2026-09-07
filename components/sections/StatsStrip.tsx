"use client";

import Link from "next/link";

import { CountUp } from "@/components/site/CountUp";
import { Container } from "@/components/site/Container";
import { GsapReveal, GsapRevealBatch } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { processSteps } from "@/lib/data/process";
import { stats } from "@/lib/data/stats";

export function StatsStrip() {
  const steps = processSteps.slice(0, 3);

  return (
    <section className="bg-white">
      <Container className="section-space">
        <GsapReveal>
          <SectionLabel>On site</SectionLabel>
          <h2 className="text-section mt-5 max-w-3xl text-charcoal">
            Partners accountable on{" "}
            <em className="font-serif font-medium italic">every</em> site.
          </h2>
          <p className="mt-4 max-w-xl text-body text-steel-dark">
            Residential towers, commercial halls, structural RCC, and select
            interiors across Gujarat — delivered with both partners present
            through critical stages and handover.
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

        <GsapReveal className="mt-14 md:mt-16" delay={80}>
          <SectionLabel>How we work</SectionLabel>
          <h3 className="text-display-md mt-5 text-charcoal">
            Three steps from scope to handover.
          </h3>
          <ol className="mt-8 flex flex-col gap-8 md:mt-10 md:gap-10">
            {steps.map((step, index) => (
              <li
                key={step.number}
                className="grid gap-3 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-10"
              >
                <p className="text-sm font-medium tracking-[-0.01em] text-steel-dark">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <p className="text-xl font-medium tracking-[-0.02em] text-charcoal md:text-2xl">
                    {step.title}
                  </p>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-steel-dark">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/process"
            className="link-underline mt-8 inline-block text-base font-medium tracking-[-0.01em] text-charcoal"
          >
            Full process →
          </Link>
        </GsapReveal>
      </Container>
    </section>
  );
}
