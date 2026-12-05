"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";

import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import { setLenisInstance } from "@/lib/lenis-control";

/**
 * Drive Lenis from the GSAP ticker so ScrollTrigger and smooth scroll stay locked.
 */
function LenisGsapBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    registerGsap();
    setLenisInstance(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    // Required for Lenis ↔ ScrollTrigger sync (official Lenis guidance)
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    const onVisibility = () => {
      if (document.visibilityState !== "visible") return;
      // Recover if an overlay left Lenis stopped or ST measurements stale
      lenis.start();
      lenis.resize();
      ScrollTrigger.refresh();
    };

    const onPageShow = () => {
      lenis.start();
      lenis.resize();
      ScrollTrigger.refresh();
    };

    const onResize = () => {
      ScrollTrigger.refresh();
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("orientationchange", onResize);

    return () => {
      setLenisInstance(null);
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(onTick);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [lenis]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1.2,
        wheelMultiplier: 0.9,
        anchors: true,
        // Avoid fighting native overscroll when the page briefly locks
        overscroll: false,
      }}
    >
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}
