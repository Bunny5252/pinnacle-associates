"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

import { Container } from "@/components/site/Container";
import { Button } from "@/components/ui/button";
import {
  serviceImages,
  type ServiceImageId,
} from "@/lib/data/editorial";
import { services } from "@/lib/data/services";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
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
  const headingId = useId();
  const reducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState(services[0]?.id ?? "");

  return (
    <section
      className="bg-sage text-charcoal"
      aria-label="Services"
      aria-labelledby={headingId}
    >
      <Container className="section-space">
        <h2
          id={headingId}
          className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] font-medium italic leading-[1.05] tracking-[-0.03em] text-charcoal"
        >
          Our services
        </h2>

        <div className="mt-10 flex flex-col md:mt-14">
          {services.map((service, index) => {
            const expanded = openId === service.id;
            const image = imageForService(service.id);
            const panelId = `service-panel-${service.id}`;
            const number = String(index + 1).padStart(2, "0");

            return (
              <article
                key={service.id}
                className={cn(
                  "bg-sage",
                  index > 0 &&
                    "shadow-[0_-18px_36px_rgba(50,56,51,0.08)]"
                )}
              >
                <h3>
                  <button
                    type="button"
                    className="grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-6 text-left md:gap-8 md:py-8"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenId((current) =>
                        current === service.id ? current : service.id
                      )
                    }
                  >
                    <span className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-numeral">
                      {number}
                    </span>
                    <span className="min-w-0 text-xl font-medium tracking-[-0.02em] text-charcoal md:text-3xl">
                      {service.title}
                    </span>
                    <span
                      aria-hidden
                      className="font-serif text-2xl text-charcoal md:text-3xl"
                    >
                      {expanded ? "↓" : "→"}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  hidden={!expanded}
                  className={cn(
                    "grid gap-5 pb-8 md:grid-cols-[minmax(0,1fr)_minmax(12rem,22rem)] md:items-start md:gap-10 md:pb-10",
                    !reducedMotion && "transition-opacity duration-300"
                  )}
                >
                  <div className="relative order-1 aspect-[4/3] w-full overflow-hidden bg-ivory md:order-2 md:aspect-[5/4]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 22rem"
                      className="object-cover"
                      priority={index === 0}
                    />
                  </div>
                  <p className="order-2 max-w-2xl text-base leading-relaxed text-olive md:order-1 md:pl-[calc(clamp(2.5rem,6vw,4.5rem)+1.5rem)] md:text-lg">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {!hideCta ? (
          <div className="mt-10 md:mt-12">
            <Button render={<Link href="/services" />} variant="darkOutline">
              View all services
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
