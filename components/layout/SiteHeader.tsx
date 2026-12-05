"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useHeroHandoff } from "@/components/hero/HeroHandoffContext";
import { MainNav } from "@/components/layout/MainNav";
import { MobileNav } from "@/components/layout/MobileNav";
import { Container } from "@/components/site/Container";
import { SiteLogo } from "@/components/site/SiteLogo";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import { scrollPageToTop } from "@/lib/lenis-control";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { handoffComplete } = useHeroHandoff();
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [navPath, setNavPath] = useState(pathname);
  const lastY = useRef(0);
  const ticking = useRef(false);

  const lightHero = isHome && !handoffComplete;

  if (pathname !== navPath) {
    setNavPath(pathname);
    setNavHidden(false);
    setMenuOpen(false);
  }

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY.current;

        if (menuOpen || reducedMotion) {
          setNavHidden(false);
        } else if (y < 48) {
          // Always show near top
          setNavHidden(false);
        } else if (delta > 6) {
          // Scroll down → hide
          setNavHidden(true);
        } else if (delta < -6) {
          // Scroll up → show
          setNavHidden(false);
        }

        lastY.current = y;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen, reducedMotion]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          navHidden && !menuOpen ? "-translate-y-full" : "translate-y-0",
          !isHome || handoffComplete
            ? "bg-[#151717] shadow-[0_1px_0_rgba(255,255,255,0.06)]"
            : "bg-transparent"
        )}
      >
        <Container
          as="div"
          className="flex h-16 min-w-0 items-center justify-between gap-3 overflow-x-clip sm:h-20"
        >
          <Link
            href="/"
            className="min-w-0 shrink"
            aria-label="Pinnacle Associates home"
            scroll
            onClick={() => {
              // Always hard-reset — same-route clicks do not change pathname,
              // and cross-route clicks must kill Lenis velocity before `/` mounts.
              scrollPageToTop({ immediate: true, resetHero: true });
            }}
          >
            <SiteLogo tone={lightHero ? "light" : "dark"} />
          </Link>

          <MainNav tone={lightHero ? "light" : "dark"} />

          <button
            type="button"
            className={cn(
              "min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-medium transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-5 sm:py-2.5 lg:hidden",
              lightHero
                ? "border-[#151717]/30 text-[#151717]"
                : "border-white/30 text-white"
            )}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>
        </Container>
      </header>

      <div id="mobile-navigation">
        <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </>
  );
}
