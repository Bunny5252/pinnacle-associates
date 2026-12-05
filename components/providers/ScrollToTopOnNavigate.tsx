"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

import { ScrollTrigger } from "@/lib/gsap/register";
import {
  recoverPageScroll,
  scrollPageToTop,
} from "@/lib/lenis-control";

/**
 * Reset scroll to top on every client-side route change.
 * useLayoutEffect runs before paint so Lenis cannot flash the previous offset
 * (mid-About scrollY was landing mid-hero on `/`).
 *
 * Delayed recover + ScrollTrigger.refresh remeasures after the new page
 * (and home hero 500vh track) mounts — fixes stuck wheel after multi-page nav.
 */
export function ScrollToTopOnNavigate() {
  const pathname = usePathname();
  const isInitialRoute = useRef(true);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    if (isInitialRoute.current) return;

    recoverPageScroll();
    scrollPageToTop({
      immediate: true,
      resetHero: pathname === "/",
    });
  }, [pathname]);

  useEffect(() => {
    if (isInitialRoute.current) {
      isInitialRoute.current = false;
      return;
    }

    const run = () => {
      recoverPageScroll();
      scrollPageToTop({
        immediate: true,
        resetHero: pathname === "/",
      });
      ScrollTrigger.refresh();
    };

    const id0 = window.setTimeout(run, 0);
    const id1 = window.setTimeout(run, 120);
    const id2 = window.setTimeout(() => {
      recoverPageScroll();
      ScrollTrigger.refresh();
    }, 320);

    return () => {
      window.clearTimeout(id0);
      window.clearTimeout(id1);
      window.clearTimeout(id2);
    };
  }, [pathname]);

  return null;
}
