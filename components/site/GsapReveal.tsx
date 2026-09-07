"use client";

import { useGSAP } from "@gsap/react";
import { useRef, type ElementType, type ReactNode } from "react";

import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import { cn } from "@/lib/utils";

const PREMIUM_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

type GsapRevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
};

export function GsapReveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
}: GsapRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      registerGsap();
      const el = ref.current;
      if (!el) return;

      if (reducedMotion) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        el,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: delay / 1000,
          ease: PREMIUM_EASE,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: ref, dependencies: [reducedMotion, delay] }
  );

  return (
    <Tag
      ref={ref}
      className={cn(reducedMotion ? "opacity-100" : "reveal-hidden", className)}
    >
      {children}
    </Tag>
  );
}

type GsapRevealBatchProps = {
  children: React.ReactNode;
  className?: string;
  selector?: string;
};

export function GsapRevealBatch({
  children,
  className,
  selector = ".gsap-reveal-item",
}: GsapRevealBatchProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      registerGsap();
      if (!ref.current) return;

      if (reducedMotion) {
        gsap.set(selector, { opacity: 1, y: 0 });
        return;
      }

      ScrollTrigger.batch(selector, {
        start: "top 90%",
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.75,
            ease: PREMIUM_EASE,
            overwrite: true,
          });
        },
        onLeaveBack: (batch) => {
          gsap.to(batch, {
            opacity: 0,
            y: 28,
            stagger: 0.05,
            duration: 0.4,
            ease: PREMIUM_EASE,
            overwrite: true,
          });
        },
      });
    },
    { scope: ref, dependencies: [reducedMotion, selector] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
