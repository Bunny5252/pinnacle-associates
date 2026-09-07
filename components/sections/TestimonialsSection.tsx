"use client";

import { useState } from "react";

import { Container } from "@/components/site/Container";
import { GsapReveal } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { testimonials } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];
  const total = testimonials.length;

  if (!active) return null;

  function goPrev() {
    setActiveIndex((current) => (current === 0 ? total - 1 : current - 1));
  }

  function goNext() {
    setActiveIndex((current) => (current === total - 1 ? 0 : current + 1));
  }

  return (
    <section id="clients" className="bg-[#f1f1f1]">
      <Container className="section-space">
        <GsapReveal>
          <SectionLabel>Clients</SectionLabel>
          <h2 className="text-section mt-5 max-w-3xl text-charcoal">
            Don&apos;t take our word for it.
          </h2>
        </GsapReveal>

        <GsapReveal delay={80} className="mt-10 md:mt-12">
          <blockquote className="max-w-4xl">
            <p className="font-serif text-lede text-charcoal italic md:text-[clamp(1.5rem,3.5vw,2.25rem)] md:leading-[1.3]">
              &ldquo;{active.quote}&rdquo;
            </p>
            <footer className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mt-10 md:gap-8">
              <div>
                <p className="text-base font-medium tracking-[-0.01em] text-charcoal">
                  {active.name}
                </p>
                <p className="mt-1 text-sm text-steel-dark">{active.role}</p>
              </div>
              <div className="flex items-center gap-3">
                {testimonials.map((_, index) => (
                  <button
                    key={testimonials[index]!.name}
                    type="button"
                    aria-label={`Show testimonial ${index + 1}`}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "flex size-10 cursor-pointer items-center justify-center rounded-full border text-xs font-medium transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      index === activeIndex
                        ? "border-charcoal bg-charcoal text-white"
                        : "border-hairline text-steel-dark hover:border-charcoal"
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous testimonial"
                  className="ml-2 flex size-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-charcoal transition-colors duration-500 hover:bg-white"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next testimonial"
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-charcoal transition-colors duration-500 hover:bg-white"
                >
                  →
                </button>
              </div>
            </footer>
          </blockquote>
        </GsapReveal>
      </Container>
    </section>
  );
}
