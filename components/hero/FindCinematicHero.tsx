"use client";

import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { useHeroHandoff } from "@/components/hero/HeroHandoffContext";
import { siteImages } from "@/lib/data/images";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * FIND scroll states:
 * 0.00  Headline + CTA, house in the lower frame
 * 0.12  Headline fades behind the rising house
 * 0.28  Outlined PINNACLE over the house
 * 0.55  The building fills the outlined letters
 * 1.00  Wordmark held over the building as About scrolls in
 */
const KEYS = [0, 0.12, 0.28, 0.42, 0.55, 0.72, 0.9, 1] as const;

const HOUSE_SCALE = [1, 1.03, 1.08, 1.12, 1.12, 1.08, 1.04, 1] as const;
/** Keep the building visible under the wordmark through the handoff */
const HOUSE_FADE = [1, 1, 1, 0.95, 0.7, 0.85, 1, 1] as const;

const CLOUD_L_X = [0, -40, -72, -100, -122, -138, -148, -154] as const;
const CLOUD_R_X = [0, 34, 60, 84, 104, 118, 128, 134] as const;

const SMOKE_Y_RATIO = [0.62, 0.48, 0.36, 0.26, 0.18, 0.1, 0.04, 0.02] as const;
const SMOKE_B_Y_RATIO = [0.74, 0.58, 0.44, 0.32, 0.22, 0.12, 0.06, 0.03] as const;

const CONTENT_OPACITY = [1, 0.65, 0.05, 0, 0, 0, 0, 0] as const;
const CONTENT_Y = [0, -16, -40, -64, -64, -64, -64, -64] as const;
const CONTENT_SCALE = [1, 0.985, 0.97, 0.955, 0.94, 0.93, 0.925, 0.92] as const;

const LOGO_OPACITY = [0, 0.1, 1, 1, 1, 1, 1, 1] as const;
const COMPOSITE_OPACITY = [0, 0, 0, 0.5, 1, 1, 0.3, 0] as const;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function sample(keys: readonly number[], values: readonly number[], p: number) {
  const progress = Math.min(1, Math.max(0, p));
  for (let i = 0; i < keys.length - 1; i++) {
    const k0 = keys[i]!;
    const k1 = keys[i + 1]!;
    if (progress <= k1) {
      const t = (progress - k0) / (k1 - k0 || 1);
      return lerp(values[i]!, values[i + 1]!, t);
    }
  }
  return values[values.length - 1]!;
}

export function FindCinematicHero() {
  const reducedMotion = useReducedMotion();
  const { setHandoffComplete, setHeroPinned } = useHeroHandoff();

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const houseRef = useRef<HTMLDivElement>(null);
  const cloudLRef = useRef<HTMLDivElement>(null);
  const cloudRRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);
  const smokeBRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const compositeRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const targetMouseX = useRef(0);
  const targetMouseY = useRef(0);

  useEffect(() => {
    if (!reducedMotion) return;

    const syncHeader = () => {
      const stageHeight = stageRef.current?.offsetHeight ?? window.innerHeight;
      setHandoffComplete(window.scrollY > stageHeight * 0.55);
      setHeroPinned(window.scrollY < 8);
    };

    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    return () => window.removeEventListener("scroll", syncHeader);
  }, [reducedMotion, setHandoffComplete, setHeroPinned]);

  useGSAP(
    () => {
      registerGsap();

      const stage = stageRef.current;
      const root = rootRef.current;
      const house = houseRef.current;
      if (!stage || !root || !house) return;

      const setBack = {
        x: gsap.quickSetter(backRef.current, "x", "px"),
        y: gsap.quickSetter(backRef.current, "y", "px"),
      };
      const setHouseOpacity = gsap.quickSetter(house, "opacity");
      const setCloudL = gsap.quickSetter(cloudLRef.current, "x", "px");
      const setCloudR = gsap.quickSetter(cloudRRef.current, "x", "px");
      const setSmoke = gsap.quickSetter(smokeRef.current, "y", "px");
      const setSmokeB = gsap.quickSetter(smokeBRef.current, "y", "px");
      const setContent = {
        y: gsap.quickSetter(contentRef.current, "y", "px"),
        scale: gsap.quickSetter(contentRef.current, "scale"),
        opacity: gsap.quickSetter(contentRef.current, "opacity"),
      };
      const setComposite = gsap.quickSetter(compositeRef.current, "opacity");
      const setLogo = gsap.quickSetter(logoRef.current, "opacity");

      const smokeH = () => smokeRef.current?.offsetHeight ?? 540;
      const smokeBH = () => smokeBRef.current?.offsetHeight ?? 620;

      const scroll = { progress: 0 };
      const apply = () => {
        const p = scroll.progress;
        const mx = mouseX.current;
        const my = mouseY.current;

        setBack.x(mx * 6);
        setBack.y(my * 4);

        // Scale from the base so lifting the roof never exposes sky below the building.
        const scale = sample(KEYS, HOUSE_SCALE, p);
        house.style.transform = `translateX(${mx * 8}px) scale(${scale})`;
        setHouseOpacity(sample(KEYS, HOUSE_FADE, p));

        setCloudL(sample(KEYS, CLOUD_L_X, p) + mx * -14);
        setCloudR(sample(KEYS, CLOUD_R_X, p) + mx * 14);

        setSmoke(sample(KEYS, SMOKE_Y_RATIO, p) * smokeH() + my * 8);
        setSmokeB(sample(KEYS, SMOKE_B_Y_RATIO, p) * smokeBH() + my * 5);

        setContent.opacity(sample(KEYS, CONTENT_OPACITY, p));
        setContent.y(sample(KEYS, CONTENT_Y, p) + my * 3);
        setContent.scale(sample(KEYS, CONTENT_SCALE, p));

        setLogo(sample(KEYS, LOGO_OPACITY, p));
        setComposite(sample(KEYS, COMPOSITE_OPACITY, p));
      };

      if (reducedMotion) {
        mouseX.current = 0;
        mouseY.current = 0;
        apply();
        setHandoffComplete(false);
        setHeroPinned(true);
        return;
      }

      gsap.fromTo(
        ".hero-copy",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 1.05, ease: "power3.out", delay: 0.15 }
      );

      const wordInners = contentRef.current?.querySelectorAll(
        ".hero-copy__word-inner"
      );
      if (wordInners?.length) {
        const isMobile = window.matchMedia("(max-width: 767px)").matches;
        gsap.fromTo(
          wordInners,
          { yPercent: isMobile ? 100 : 110 },
          {
            yPercent: 0,
            duration: 1,
            stagger: 0.08,
            ease: "power3.out",
            delay: 0.12,
          }
        );
      }

      const easeScroll = gsap.quickTo(scroll, "progress", {
        duration: 0.45,
        ease: "power2.out",
        onUpdate: apply,
      });
      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () => `+=${root.offsetHeight - stage.offsetHeight}`,
        onUpdate: (self) => easeScroll(self.progress),
        onEnter: () => setHeroPinned(true),
        onEnterBack: () => {
          setHeroPinned(true);
          setHandoffComplete(false);
        },
        onLeave: () => {
          setHeroPinned(false);
          setHandoffComplete(true);
        },
        onLeaveBack: () => {
          setHeroPinned(false);
          setHandoffComplete(false);
        },
      });

      setHeroPinned(true);
      setHandoffComplete(false);

      const fine = window.matchMedia("(pointer: fine)");
      let raf = 0;
      const tickMouse = () => {
        mouseX.current += (targetMouseX.current - mouseX.current) * 0.07;
        mouseY.current += (targetMouseY.current - mouseY.current) * 0.07;
        apply();
        raf = requestAnimationFrame(tickMouse);
      };

      const onMove = (event: MouseEvent) => {
        if (!fine.matches) return;
        const rect = stage.getBoundingClientRect();
        targetMouseX.current = (event.clientX - rect.left) / rect.width - 0.5;
        targetMouseY.current = (event.clientY - rect.top) / rect.height - 0.5;
      };

      if (fine.matches) {
        stage.addEventListener("mousemove", onMove, { passive: true });
        raf = requestAnimationFrame(tickMouse);
      }

      apply();

      return () => {
        cancelAnimationFrame(raf);
        stage.removeEventListener("mousemove", onMove);
        st.kill();
      };
    },
    { scope: rootRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative [--stage-height:max(100svh,32rem)] md:[--stage-height:100svh]",
        reducedMotion ? "h-[var(--stage-height)]" : "h-[calc(var(--stage-height)+64svh)] md:h-[184svh]"
      )}
    >
      <section
        ref={stageRef}
        className="sticky top-0 flex h-[var(--stage-height)] w-full flex-col overflow-hidden bg-[#c9d6e2]"
      >
        {/* 1. Sky */}
        <div ref={backRef} className="absolute inset-0 z-0 will-change-transform">
          <Image
            src={siteImages.heroSkyPlate}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
            aria-hidden
          />
        </div>

        {/* 2. Copy sits under the header, clear of the roof */}
        <div
          ref={contentRef}
          className="pointer-events-none relative z-[1] flex min-h-[max(51svh,23rem)] shrink-0 flex-col pt-20 pb-8 will-change-transform md:min-h-[max(54svh,calc(100svh-26rem))] md:pt-[clamp(6.5rem,14svh,8.5rem)] md:pb-10"
        >
          <div className="hero-copy pointer-events-auto max-md:flex max-md:grow max-md:flex-col max-md:justify-evenly">
            <div className="hero-copy__title" aria-label="Built to Endure">
              <h1>
                <span className="hero-copy__word hero-copy__word--mobile" aria-hidden>
                  <span className="hero-copy__word-inner">Built to</span>
                </span>
                <span className="hero-copy__word hero-copy__word--mobile" aria-hidden>
                  <span className="hero-copy__word-inner">Endure</span>
                </span>
                {(["Built", "to", "Endure"] as const).map((word) => (
                  <span
                    key={word}
                    className="hero-copy__word hero-copy__word--desktop"
                    aria-hidden
                  >
                    <span className="hero-copy__word-inner">{word}</span>
                  </span>
                ))}
              </h1>
            </div>

            <div className="hero-copy__text">
              <p className="md:hidden">
                From strong foundations
                <br />
                to refined interiors.
              </p>
              <p className="em mt-1 md:hidden">
                Crafted with precision
                <br />
                Built to last.
              </p>
              <p className="hidden md:block">
                From strong foundations to refined interiors.
              </p>
              <p className="em mt-1 hidden md:block">
                Work meant to last.
              </p>
            </div>

            <div className="hero-copy__actions">
              <Link
                href="/about"
                className="group/button btn-text-roll hero-cta inline-flex h-12 max-w-full items-center justify-center gap-2.5 rounded-full bg-near-black hover:bg-heading focus-visible:outline-near-black px-6 text-sm font-medium text-white transition-[background-color,scale,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-x-[1.02] md:h-14 md:px-8 md:text-base"
              >
                <span className="hero-cta__icon hero-cta__icon--spacer hidden md:flex" aria-hidden />
                <span className="btn-text-roll-inner">
                  <span>Our story</span>
                  <span aria-hidden>Our story</span>
                </span>
                <span className="hero-cta__icon" aria-hidden>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="size-5"
                  >
                    <path
                      fill="currentColor"
                      d="m20.78 12.531-6.75 6.75a.75.75 0 1 1-1.06-1.061l5.47-5.47H3.75a.75.75 0 1 1 0-1.5h14.69l-5.47-5.469a.75.75 0 1 1 1.06-1.061l6.75 6.75a.75.75 0 0 1 0 1.061"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* 3. Villa fills the space below the copy — rises over headline, stays through the handoff */}
        <div
          ref={houseRef}
          className="pointer-events-none relative z-[2] min-h-0 flex-1 origin-bottom will-change-transform"
          aria-hidden
        >
          <Image
            src={siteImages.heroStructure}
            alt=""
            fill
            className="object-cover object-top"
            sizes="100vw"
            priority
            onLoad={({ currentTarget }) => {
              // Reuse the selected responsive image for the wordmark fill.
              if (compositeRef.current) {
                compositeRef.current.style.backgroundImage = `url("${currentTarget.currentSrc}")`;
              }
            }}
          />
        </div>

        {/* 4. Side clouds */}
        <div className="pointer-events-none absolute inset-0 z-[3]" aria-hidden>
          <div
            ref={cloudLRef}
            className="absolute top-[62%] left-[-78%] h-[20vh] w-[72vw] will-change-transform mix-blend-screen opacity-40 md:top-[25%] md:left-[-22%] md:h-[477px] md:w-[1124px] md:opacity-100"
          >
            <Image
              src={siteImages.heroCloud}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 72vw, 1120px"
            />
          </div>
          <div
            ref={cloudRRef}
            className="absolute top-[58%] right-[-72%] h-[18vh] w-[60vw] will-change-transform mix-blend-screen opacity-40 md:top-[20%] md:right-[-22%] md:h-[397px] md:w-[936px] md:opacity-100"
          >
            <Image
              src={siteImages.heroCloud}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 60vw, 940px"
            />
          </div>
        </div>

        {/* 5. Fill and stroke share the same font and baseline throughout the fade. */}
        <div
          ref={logoRef}
          className="pointer-events-none absolute top-[54%] left-1/2 z-[4] w-[min(94vw,1100px)] -translate-x-1/2 -translate-y-1/2 opacity-0 drop-shadow-md md:top-[44%]"
          aria-hidden
        >
          <p
            className="relative text-center text-[clamp(3.25rem,12vw,9rem)] leading-none font-black tracking-[-0.06em] text-transparent"
            style={{ WebkitTextStroke: "1.75px rgba(255,255,255,0.92)" }}
          >
            PINNACLE
            <span
              ref={compositeRef}
              className="absolute inset-0 bg-cover bg-clip-text bg-center opacity-0"
            >
              PINNACLE
            </span>
          </p>
          <p className="mt-2 text-center text-[clamp(0.75rem,2vw,1.35rem)] font-medium tracking-[0.28em] text-white uppercase md:mt-3">
            Associates
          </p>
        </div>

        {/* 6. Foreground mist */}
        <div
          ref={smokeRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[22svh] opacity-45 will-change-transform mix-blend-screen md:h-[min(32svh,420px)] md:opacity-60"
          aria-hidden
        >
          <Image
            src={siteImages.heroSmoke}
            alt=""
            fill
            className="object-cover object-top"
            sizes="100vw"
          />
        </div>
        <div
          ref={smokeBRef}
          className="pointer-events-none absolute inset-x-0 bottom-[-5%] z-[5] h-[24svh] opacity-35 will-change-transform mix-blend-screen md:h-[min(28svh,380px)] md:opacity-50"
          aria-hidden
        >
          <Image
            src={siteImages.heroSmoke}
            alt=""
            fill
            className="object-cover object-top scale-x-[-1]"
            sizes="100vw"
          />
        </div>
      </section>
    </div>
  );
}
