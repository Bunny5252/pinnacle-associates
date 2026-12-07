"use client";

import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { useHeroHandoff } from "@/components/hero/HeroHandoffContext";
import { siteImages } from "@/lib/data/images";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * FIND scroll states (from live screenshots):
 * 0.00  Headline + CTA, house in lower third, soft mist
 * 0.12  Headline fades BEHIND rising house; nav hides
 * 0.28  Outlined PINNACLE / ASSOCIATES over full house
 * 0.48  Outline → composite crossfade (architecture in letters)
 * 0.70  Clean mask payoff; free house gone
 * 0.90  Foreground mist covers lower letters → white handoff
 */
const KEYS = [0, 0.12, 0.28, 0.42, 0.55, 0.7, 0.85, 1] as const;

const HOUSE_SCALE = [1, 1.08, 1.16, 1.22, 1.26, 1.28, 1.29, 1.3] as const;
const HOUSE_Y = [0, -160, -300, -400, -480, -540, -570, -590] as const;
/** Free house stays visible through outline; fades as composite takes over */
const HOUSE_FADE = [1, 1, 1, 0.95, 0.35, 0, 0, 0] as const;

const CLOUD_L_X = [0, -40, -72, -100, -122, -138, -148, -154] as const;
const CLOUD_R_X = [0, 34, 60, 84, 104, 118, 128, 134] as const;

const SMOKE_Y_RATIO = [0.62, 0.48, 0.36, 0.26, 0.18, 0.1, 0.04, 0.02] as const;
const SMOKE_B_Y_RATIO = [0.74, 0.58, 0.44, 0.32, 0.22, 0.12, 0.06, 0.03] as const;

const CONTENT_OPACITY = [1, 0.35, 0.05, 0, 0, 0, 0, 0] as const;
const CONTENT_Y = [0, 28, 56, 80, 100, 115, 125, 130] as const;
const CONTENT_SCALE = [1, 0.985, 0.97, 0.955, 0.94, 0.93, 0.925, 0.92] as const;

const LOGO_OPACITY = [0, 0.15, 1, 0.85, 0.2, 0, 0, 0] as const;
const COMPOSITE_OPACITY = [0, 0, 0.05, 0.55, 1, 0.85, 0.15, 0] as const;
/** Keep ASSOCIATES locked to PINNACLE — never linger alone after the wordmark fades */
const ASSOCIATES_FILL = [0, 0, 0, 0.35, 1, 0.75, 0, 0] as const;
/** White veil arrives earlier so mobile never stalls on empty sky + ASSOCIATES */
const OVERLAP_OPACITY = [0, 0, 0.06, 0.18, 0.4, 0.72, 1, 1] as const;

const MASK_SVG = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1400 280'><text x='50%' y='72%' text-anchor='middle' font-family='Arial Black, Helvetica Neue, Arial, sans-serif' font-weight='900' font-size='168' letter-spacing='-10'>PINNACLE</text></svg>`
);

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
  const compositeHouseRef = useRef<HTMLDivElement>(null);
  const cloudLRef = useRef<HTMLDivElement>(null);
  const cloudRRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);
  const smokeBRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const compositeRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const associatesRef = useRef<HTMLParagraphElement>(null);
  const overlapRef = useRef<HTMLDivElement>(null);

  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const targetMouseX = useRef(0);
  const targetMouseY = useRef(0);
  const scrollP = useRef(0);

  useGSAP(
    () => {
      registerGsap();

      const stage = stageRef.current;
      const root = rootRef.current;
      if (!stage || !root) return;

      const setBack = {
        x: gsap.quickSetter(backRef.current, "x", "px"),
        y: gsap.quickSetter(backRef.current, "y", "px"),
      };
      const setHouse = {
        x: gsap.quickSetter(houseRef.current, "x", "px"),
        y: gsap.quickSetter(houseRef.current, "y", "px"),
        scale: gsap.quickSetter(houseRef.current, "scale"),
        opacity: gsap.quickSetter(houseRef.current, "opacity"),
      };
      const setCompositeHouse = {
        x: gsap.quickSetter(compositeHouseRef.current, "x", "px"),
        y: gsap.quickSetter(compositeHouseRef.current, "y", "px"),
        scale: gsap.quickSetter(compositeHouseRef.current, "scale"),
      };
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
      const setAssociates = gsap.quickSetter(associatesRef.current, "opacity");
      const setOverlap = gsap.quickSetter(overlapRef.current, "opacity");

      const smokeH = () => smokeRef.current?.offsetHeight ?? 540;
      const smokeBH = () => smokeBRef.current?.offsetHeight ?? 620;

      const apply = () => {
        const p = scrollP.current;
        const mx = mouseX.current;
        const my = mouseY.current;

        setBack.x(mx * 6);
        setBack.y(my * 4);

        const houseScale = sample(KEYS, HOUSE_SCALE, p) + my * -0.008;
        const houseY = sample(KEYS, HOUSE_Y, p) + my * -10;
        const houseX = mx * 8;

        setHouse.scale(houseScale);
        setHouse.y(houseY);
        setHouse.x(houseX);
        setHouse.opacity(sample(KEYS, HOUSE_FADE, p));

        setCompositeHouse.scale(houseScale);
        setCompositeHouse.y(houseY);
        setCompositeHouse.x(houseX);

        setCloudL(sample(KEYS, CLOUD_L_X, p) + mx * -14);
        setCloudR(sample(KEYS, CLOUD_R_X, p) + mx * 14);

        setSmoke(sample(KEYS, SMOKE_Y_RATIO, p) * smokeH() + my * 8);
        setSmokeB(sample(KEYS, SMOKE_B_Y_RATIO, p) * smokeBH() + my * 5);

        setContent.opacity(sample(KEYS, CONTENT_OPACITY, p));
        setContent.y(sample(KEYS, CONTENT_Y, p) + my * 3);
        setContent.scale(sample(KEYS, CONTENT_SCALE, p));

        setLogo(sample(KEYS, LOGO_OPACITY, p));
        setComposite(sample(KEYS, COMPOSITE_OPACITY, p));
        setAssociates(sample(KEYS, ASSOCIATES_FILL, p));
        setOverlap(sample(KEYS, OVERLAP_OPACITY, p));
      };

      if (reducedMotion) {
        scrollP.current = 0;
        mouseX.current = 0;
        mouseY.current = 0;
        apply();
        setHandoffComplete(true);
        setHeroPinned(false);
        return;
      }

      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 24 },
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

      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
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
        onUpdate: (self) => {
          scrollP.current = self.progress;
          apply();
        },
      });

      setHeroPinned(true);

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
    { scope: rootRef, dependencies: [reducedMotion] }
  );

  const houseClass =
    "pointer-events-none absolute inset-x-0 top-[64vh] h-[36vh] origin-bottom will-change-transform md:top-[58vh] md:h-[1708px]";

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative -mb-[100vh]",
        reducedMotion ? "h-screen" : "h-[220vh] md:h-[500vh]"
      )}
    >
      <section
        ref={stageRef}
        className="sticky top-0 h-screen w-full overflow-hidden bg-[#c9d6e2]"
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

        {/* 2. FIND-structured copy cluster — sits behind rising house */}
        <div
          ref={contentRef}
          className="pointer-events-none absolute inset-0 z-[1] grid place-items-center pb-[26vh] will-change-transform sm:pb-[22vh] md:pb-[34vh] lg:pb-[38vh]"
        >
          <div className="hero-copy pointer-events-auto">
            <div className="hero-copy__title" aria-label="We build spaces that work.">
              <h1>
                {(["We", "build", "spaces."] as const).map((word) => (
                  <span key={word} className="hero-copy__word" aria-hidden>
                    <span className="hero-copy__word-inner">{word}</span>
                  </span>
                ))}
              </h1>
            </div>

            <div className="hero-copy__text">
              <p className="md:hidden">
                Civil construction and interior execution
                <br />
                in Dahod, Gujarat.
              </p>
              <p className="em mt-1 md:hidden">
                We take projects from drawings to
                <br />
                handover.
              </p>
              <p className="hidden md:block">
                Civil construction and interior execution in Dahod, Gujarat.
              </p>
              <p className="em mt-1 hidden md:block">
                We take projects from drawings to handover.
              </p>
            </div>

            <div className="hero-copy__actions">
              <Link
                href="/about"
                className="group/button btn-text-roll hero-cta inline-flex h-12 max-w-full items-center justify-center gap-2.5 rounded-full bg-[#151717] px-6 text-sm font-medium text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-x-[1.02] md:h-14 md:px-8 md:text-base"
              >
                {/* Matches arrow width so label sits on the title centerline (desktop) */}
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

        {/* 3. Free house — rises over headline, stays through outline */}
        <div ref={houseRef} className={cn(houseClass, "z-[2]")} aria-hidden>
          <Image
            src={siteImages.heroStructure}
            alt=""
            fill
            className="object-cover object-top"
            sizes="100vw"
            priority
          />
        </div>

        {/* 4. Side clouds — mobile: low + far off-edge so copy stays clear */}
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

        {/* 5. Outline wordmark — white stroke like FIND */}
        <div
          ref={logoRef}
          className="pointer-events-none absolute top-[44%] left-1/2 z-[4] w-[min(94vw,1100px)] -translate-x-1/2 -translate-y-1/2 opacity-0"
          aria-hidden
        >
          <p
            className="text-center text-[clamp(3.25rem,12vw,9rem)] leading-none font-black tracking-[-0.06em] text-transparent"
            style={{ WebkitTextStroke: "1.75px rgba(255,255,255,0.92)" }}
          >
            PINNACLE
          </p>
          <p
            className="mt-2 text-center text-[clamp(0.75rem,2vw,1.35rem)] font-medium tracking-[0.28em] text-transparent uppercase md:mt-3"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.85)" }}
          >
            Associates
          </p>
        </div>

        {/* 6. Composite — architecture only inside letters; sky around */}
        <div
          ref={compositeRef}
          className="pointer-events-none absolute inset-0 z-[4] opacity-0"
          aria-hidden
        >
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage: `url("data:image/svg+xml,${MASK_SVG}")`,
              maskImage: `url("data:image/svg+xml,${MASK_SVG}")`,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskSize: "min(92vw, 1100px) auto",
              maskSize: "min(92vw, 1100px) auto",
              WebkitMaskPosition: "center 40%",
              maskPosition: "center 40%",
            }}
          >
            <div className="absolute inset-0">
              <Image
                src={siteImages.heroSkyPlate}
                alt=""
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div ref={compositeHouseRef} className={houseClass}>
              <Image
                src={siteImages.heroStructure}
                alt=""
                fill
                className="object-cover object-top"
                sizes="100vw"
              />
            </div>
          </div>
          <p
            ref={associatesRef}
            className="absolute top-[calc(44%+clamp(1.75rem,6vw,6rem))] left-1/2 w-[min(94vw,1100px)] -translate-x-1/2 text-center text-[clamp(0.75rem,2vw,1.5rem)] font-medium tracking-[0.28em] text-[#151717] uppercase opacity-0"
          >
            Associates
          </p>
        </div>

        {/* 7. Foreground mist — in front of wordmark (FIND depth) */}
        <div
          ref={smokeRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[32vh] will-change-transform mix-blend-screen md:h-[620px]"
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
          className="pointer-events-none absolute inset-x-0 bottom-[-5%] z-[5] h-[36vh] will-change-transform mix-blend-screen opacity-90 md:h-[540px]"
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

        {/* 8. White handoff — full-screen veil so About never stacks under PINNACLE */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[18vh] bg-gradient-to-b from-transparent via-white/80 to-white md:h-[300px]"
          aria-hidden
        />
        <div
          ref={overlapRef}
          className="pointer-events-none absolute inset-0 z-[6] bg-white opacity-0"
          aria-hidden
        />
      </section>
    </div>
  );
}
