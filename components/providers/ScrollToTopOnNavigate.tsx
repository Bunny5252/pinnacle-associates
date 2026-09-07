"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

import { ScrollTrigger } from "@/lib/gsap/register";
import { scrollPageToTop } from "@/lib/lenis-control";

/**
 * Reset scroll to top on every client-side route change.
 * useLayoutEffect runs before paint so Lenis cannot flash the previous offset
 * (mid-About scrollY was landing mid-hero on `/`).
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

    const id = window.setTimeout(() => {
      scrollPageToTop({
        immediate: true,
        resetHero: pathname === "/",
      });
      ScrollTrigger.refresh();
    }, 0);

    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
