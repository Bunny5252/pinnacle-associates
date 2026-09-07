"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";

import { gsap, registerGsap, useGSAP } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import { cn } from "@/lib/utils";

export type ShowcaseItem = {
  title: string;
  description: string;
  year: string;
  link: string;
  image: string;
  imageAlt?: string;
};

type ProjectShowcaseProps = {
  title?: string;
  items: ShowcaseItem[];
  className?: string;
};

export function ProjectShowcase({
  title,
  items,
  className,
}: ProjectShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const xTo = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const yTo = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewVisible, setPreviewVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  const active = items[activeIndex] ?? items[0]!;

  useGSAP(
    () => {
      registerGsap();
      const preview = previewRef.current;
      if (!preview || reducedMotion) return;

      gsap.set(preview, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
      xTo.current = gsap.quickTo(preview, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      yTo.current = gsap.quickTo(preview, "y", {
        duration: 0.45,
        ease: "power3.out",
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    xTo.current?.(event.clientX - rect.left);
    yTo.current?.(event.clientY - rect.top);
  };

  return (
    <div
      ref={sectionRef}
      className={cn("relative", className)}
      onMouseMove={handleMove}
      onMouseLeave={() => setPreviewVisible(false)}
    >
      {title ? (
        <h3 className="mb-8 max-w-xl text-xl font-medium tracking-[-0.02em] text-white md:text-2xl">
          {title}
        </h3>
      ) : null}

      {/* Mobile / tablet: sticky image so photos are not hover-only */}
      <div className="sticky top-20 z-10 mb-8 bg-[#151717] pb-2 md:hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#383a3a] bg-[#1a1c1c]">
          <Image
            key={active.image}
            src={active.image}
            alt={active.imageAlt ?? active.title}
            fill
            sizes="100vw"
            className="object-cover transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            priority={activeIndex === 0}
          />
        </div>
        <p className="label-mono mt-3 text-white/40">
          {active.year} · {active.title}
        </p>
      </div>

      <ul className="divide-y divide-[#383a3a] border-y border-[#383a3a]">
        {items.map((item, index) => (
          <li key={`${item.year}-${item.title}`}>
            <Link
              href={item.link}
              className={cn(
                "group grid gap-4 py-10 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:gap-12 lg:py-12",
                index === activeIndex ? "bg-[#1a1c1c]" : "hover:bg-[#1a1c1c]"
              )}
              onMouseEnter={() => {
                setActiveIndex(index);
                setPreviewVisible(true);
              }}
              onFocus={() => {
                setActiveIndex(index);
                setPreviewVisible(true);
              }}
              onBlur={() => setPreviewVisible(false)}
              onTouchStart={() => setActiveIndex(index)}
            >
              <p className="label-mono text-white/40">{item.year}</p>
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.02em] text-white md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/55">
                  {item.description}
                </p>
              </div>
              <span className="hidden items-center justify-end text-white/35 transition-colors group-hover:text-white sm:flex">
                <ArrowUpRight className="size-5" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {!reducedMotion ? (
        <div
          ref={previewRef}
          className={cn(
            "pointer-events-none absolute top-0 left-0 z-20 hidden h-56 w-72 overflow-hidden border border-white/15 bg-[#151717] shadow-[0_24px_60px_rgba(0,0,0,0.45)] md:block",
            "transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            previewVisible ? "opacity-100" : "opacity-0"
          )}
          aria-hidden
        >
          <Image
            key={active.image}
            src={active.image}
            alt=""
            fill
            sizes="288px"
            className="object-cover"
          />
        </div>
      ) : null}
    </div>
  );
}
