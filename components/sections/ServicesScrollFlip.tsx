"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

import { Container } from "@/components/site/Container";
import { SectionLabel } from "@/components/site/SectionLabel";
import { Button } from "@/components/ui/button";
import {
  Flip,
  gsap,
  Observer,
  registerGsap,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import {
  serviceImages,
  type ServiceImageId,
} from "@/lib/data/editorial";
import { services } from "@/lib/data/services";
import { cn } from "@/lib/utils";

function imageForService(id: string) {
  if (id in serviceImages) {
    return serviceImages[id as ServiceImageId];
  }
  return serviceImages.residential;
}

type ServicesScrollFlipProps = {
  /** When true, hide the “View all services” CTA (e.g. on /services). */
  hideCta?: boolean;
};

export function ServicesScrollFlip({ hideCta = false }: ServicesScrollFlipProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pendingFlipRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const activeIndexRef = useRef(0);
  const scrollDirRef = useRef<1 | -1>(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const activeService = services[activeIndex] ?? services[0]!;
  const activeImage = imageForService(activeService.id);
  const prevImage = imageForService(
    services[Math.max(0, activeIndex - 1)]?.id ?? activeService.id
  );
  const nextImage = imageForService(
    services[Math.min(services.length - 1, activeIndex + 1)]?.id ??
      activeService.id
  );

  useLayoutEffect(() => {
    const state = pendingFlipRef.current;
    const stage = stageRef.current;
    if (!state || !stage || reducedMotion) {
      pendingFlipRef.current = null;
      return;
    }

    Flip.from(state, {
      duration: scrollDirRef.current > 0 ? 0.7 : 0.55,
      ease: scrollDirRef.current > 0 ? "power2.inOut" : "power3.out",
      absolute: true,
      scale: true,
      onEnter: (elements) => {
        gsap.fromTo(
          elements,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: "power2.out" }
        );
      },
    });
    pendingFlipRef.current = null;
  }, [activeIndex, reducedMotion]);

  useGSAP(
    () => {
      registerGsap();
      const section = sectionRef.current;
      if (!section || reducedMotion) return;

      const rows = gsap.utils.toArray<HTMLElement>(
        "[data-service-row]",
        section
      );
      if (!rows.length) return;

      const observer = Observer.create({
        target: section,
        type: "wheel,touch",
        // Never block Lenis / native page scroll — only read direction for Flip.
        preventDefault: false,
        onChangeY: (self) => {
          scrollDirRef.current = self.deltaY >= 0 ? 1 : -1;
        },
      });

      const setActive = (index: number) => {
        if (index === activeIndexRef.current) return;
        const next = Math.max(0, Math.min(services.length - 1, index));
        if (stageRef.current) {
          pendingFlipRef.current = Flip.getState(stageRef.current);
        }
        activeIndexRef.current = next;
        setActiveIndex(next);
      };

      const rowTriggers = rows.map((row, index) =>
        ScrollTrigger.create({
          trigger: row,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        })
      );

      const revealTween = gsap.fromTo(
        "[data-service-reveal]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      return () => {
        observer.kill();
        rowTriggers.forEach((trigger) => trigger.kill());
        revealTween.scrollTrigger?.kill();
        revealTween.kill();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      className="bg-[#151717] text-white"
      aria-label="Services"
    >
      <Container className="section-space">
        <div data-service-reveal>
          <SectionLabel className="text-white/45">Services</SectionLabel>
          <h2 className="text-section mt-5 max-w-3xl text-white">
            Construction services we deliver.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/55">
            Pick a line below to see what we take on. Each one has a clear scope
            and a defined way we price and run the work.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,28rem)] lg:items-start lg:gap-14">
          <div className="divide-y divide-[#383a3a] border-y border-[#383a3a]">
            {services.map((service, index) => (
              <article
                key={service.id}
                data-service-row
                data-service-reveal
                className={cn(
                  "grid gap-3 py-8 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:grid-cols-[5rem_1fr] sm:gap-8 lg:py-10",
                  index === activeIndex ? "bg-[#1a1c1c]" : "bg-transparent"
                )}
              >
                <p
                  className={cn(
                    "label-mono",
                    index === activeIndex ? "text-white/70" : "text-white/40"
                  )}
                >
                  {service.number}
                </p>
                <div>
                  <h3
                    className={cn(
                      "text-xl font-medium tracking-[-0.02em] md:text-2xl",
                      index === activeIndex ? "text-white" : "text-white/85"
                    )}
                  >
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55 md:text-base">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="lg:sticky lg:top-28">
            <div
              ref={stageRef}
              className="relative aspect-[4/5] w-full overflow-hidden border border-[#383a3a] bg-[#1a1c1c]"
            >
              <Image
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 28rem"
                className="object-cover"
                priority={activeIndex === 0}
              />
              {/* Preload neighbors so scroll flips do not flash empty */}
              {prevImage.src !== activeImage.src ? (
                <Image
                  src={prevImage.src}
                  alt=""
                  width={1}
                  height={1}
                  className="pointer-events-none absolute size-px opacity-0"
                  aria-hidden
                />
              ) : null}
              {nextImage.src !== activeImage.src &&
              nextImage.src !== prevImage.src ? (
                <Image
                  src={nextImage.src}
                  alt=""
                  width={1}
                  height={1}
                  className="pointer-events-none absolute size-px opacity-0"
                  aria-hidden
                />
              ) : null}
            </div>
            <p className="label-mono mt-4 text-white/40">
              {activeService.number} · {activeService.title}
            </p>
          </div>
        </div>

        {!hideCta ? (
          <div className="mt-12" data-service-reveal>
            <Button
              render={<Link href="/services" />}
              className="border-white/40 bg-transparent text-white hover:bg-white hover:text-[#151717]"
            >
              View all services
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
