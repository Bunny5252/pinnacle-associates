"use client";

import { useMediaQuery } from "@react-hook/media-query";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";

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

  const canHover = useMediaQuery("(min-width: 768px) and (hover: hover) and (pointer: fine)");
  const showPreview = canHover && !reducedMotion;
  const active = items[activeIndex] ?? items[0]!;

  useGSAP(
    () => {
      registerGsap();
      const preview = previewRef.current;
      if (!preview || !showPreview) return;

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
    { scope: sectionRef, dependencies: [showPreview], revertOnUpdate: true }
  );

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!showPreview || event.pointerType !== "mouse" || !sectionRef.current) return;
    setPreviewVisible(true);
    const rect = sectionRef.current.getBoundingClientRect();
    xTo.current?.(event.clientX - rect.left);
    yTo.current?.(event.clientY - rect.top);
  };

  return (
    <div
      ref={sectionRef}
      className={cn("relative", className)}
      onPointerMove={showPreview ? handleMove : undefined}
      onPointerLeave={() => setPreviewVisible(false)}
    >
      {title ? (
        <h3 className="mb-8 max-w-xl text-xl font-medium tracking-[-0.02em] text-heading md:text-2xl">
          {title}
        </h3>
      ) : null}

      <ul className="divide-y divide-hairline border-y border-hairline">
        {items.map((item, index) => (
          <li key={`${item.year}-${item.title}`}>
            <Link
              href={item.link}
              className={cn(
                "group grid gap-4 px-4 py-10 md:px-6 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:gap-12 lg:py-12",
                canHover && index === activeIndex && "bg-sage"
              )}
              onPointerEnter={(event) => {
                if (canHover && event.pointerType === "mouse") {
                  setActiveIndex(index);
                } else {
                  setPreviewVisible(false);
                }
              }}
              onFocus={() => {
                if (canHover) setActiveIndex(index);
              }}
              onBlur={() => setPreviewVisible(false)}
            >
              <p className="label-mono text-primary">{item.year}</p>
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.02em] text-heading md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <span className="hidden items-center justify-end text-primary transition-colors group-hover:text-primary-hover sm:flex">
                <ArrowUpRight className="size-5" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {showPreview ? (
        <div
          ref={previewRef}
          className={cn(
            "pointer-events-none absolute top-0 left-0 z-20 hidden h-56 w-72 overflow-hidden border border-hairline bg-sage shadow-[0_24px_60px_rgba(50,56,51,0.22)] md:block",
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
