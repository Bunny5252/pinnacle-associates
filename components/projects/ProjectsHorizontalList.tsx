"use client";

import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, type FocusEvent } from "react";

import { Container } from "@/components/site/Container";
import { SectionLabel } from "@/components/site/SectionLabel";
import {
  formatProjectCardLocation,
  formatProjectCardMeta,
  getListedProjects,
  projectFilterLabel,
  projectFilters,
  type Project,
  type ProjectFilter,
} from "@/lib/data/projects";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap/register";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import { cn } from "@/lib/utils";

type ProjectsHorizontalListProps = {
  items?: Project[];
};

export function ProjectsHorizontalList({
  items = getListedProjects(),
}: ProjectsHorizontalListProps) {
  const reducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return items;
    return items.filter((project) => project.category === activeFilter);
  }, [activeFilter, items]);

  useGSAP(
    () => {
      registerGsap();

      const section = sectionRef.current;
      const track = trackRef.current;
      const pin = pinRef.current;
      if (!section || !track || !pin) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        if (reducedMotion) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.scrollTrigger?.kill(true);
          tween.kill();
          gsap.set(track, { clearProps: "transform" });
          gsap.set(pin, { clearProps: "transform,top,left,width,position,zIndex" });
        };
      });

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [filteredProjects, reducedMotion, activeFilter],
      revertOnUpdate: true,
    }
  );

  const onCardFocus = (event: FocusEvent<HTMLAnchorElement>) => {
    if (window.innerWidth < 1024 || reducedMotion) return;
    const card = event.currentTarget;
    const track = trackRef.current;
    if (!track) return;

    const cardRect = card.getBoundingClientRect();
    const currentX = gsap.getProperty(track, "x") as number;
    const overflowRight = cardRect.right - window.innerWidth + 48;
    const overflowLeft = 48 - cardRect.left;

    if (overflowRight > 0) {
      gsap.to(track, { x: currentX - overflowRight, duration: 0.35, ease: "power2.out" });
    } else if (overflowLeft > 0) {
      gsap.to(track, { x: currentX + overflowLeft, duration: 0.35, ease: "power2.out" });
    }
  };

  const FilterNav = (
    <nav
      className="mt-8 flex flex-wrap gap-2 lg:mt-10 lg:flex-col lg:gap-1"
      aria-label="Project categories"
    >
      {projectFilters.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={isActive}
            onClick={() => {
              setActiveFilter(filter);
              if (trackRef.current) {
                gsap.set(trackRef.current, { x: 0 });
              }
              requestAnimationFrame(() => ScrollTrigger.refresh());
            }}
            className={cn(
              "label-mono min-h-11 cursor-pointer border px-4 py-2.5 text-left transition-colors lg:min-h-10 lg:border-0 lg:px-0 lg:py-2",
              isActive
                ? "border-charcoal text-charcoal lg:text-charcoal"
                : "border-hairline text-steel-dark hover:text-charcoal lg:border-0"
            )}
          >
            {projectFilterLabel(filter)}
          </button>
        );
      })}
    </nav>
  );

  return (
    <section ref={sectionRef} className="page-offset bg-white">
      {/* Mobile / tablet — vertical */}
      <div className="lg:hidden">
        <Container className="section-space">
          <SectionLabel>Projects</SectionLabel>
          <h1 className="text-section mt-5 font-medium text-charcoal">
            Work, carefully delivered.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-steel-dark">
            Filter by category. Open a project for photographs, year, and place.
          </p>
          {FilterNav}
          <ul className="mt-10 space-y-8">
            {filteredProjects.map((project) => {
              const place = formatProjectCardLocation(project.location);
              return (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] overflow-hidden border border-hairline bg-charcoal">
                    <Image
                      src={project.coverImage}
                      alt={
                        place
                          ? `${project.title}, ${place}`
                          : project.title
                      }
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h2 className="text-xl font-medium tracking-[-0.02em] text-charcoal group-hover:text-charcoal/70">
                      {project.title}
                    </h2>
                    <p className="label-mono text-steel-dark">{project.year}</p>
                  </div>
                  {place ? (
                    <p className="label-mono mt-1 text-steel-dark">{place}</p>
                  ) : null}
                </Link>
              </li>
              );
            })}
          </ul>
        </Container>
      </div>

      {/* Desktop — pinned horizontal scrub */}
      <div ref={pinRef} className="hidden lg:block">
        <div
          ref={trackRef}
          className="flex h-screen w-max will-change-transform"
          role="region"
          aria-label="Project gallery"
        >
          <div className="flex h-full w-[min(36vw,28rem)] shrink-0 flex-col justify-center border-r border-hairline bg-white px-10 xl:w-[min(32vw,26rem)] xl:px-14">
            <SectionLabel>Projects</SectionLabel>
            <h1 className="text-section mt-5 font-medium text-charcoal">
              Work, carefully delivered.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-steel-dark">
              Towers, halls, industrial sheds, and interiors — named sites and years.
            </p>
            {FilterNav}
          </div>

          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              onFocus={onCardFocus}
              className="group relative flex h-full w-[min(52vw,40rem)] shrink-0 flex-col justify-end border-r border-hairline"
            >
              <div className="absolute inset-0">
                <Image
                  src={project.coverImage}
                  alt={`${project.title}, ${project.location}`}
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  sizes="52vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#151717]/80 via-[#151717]/20 to-transparent"
                  aria-hidden
                />
              </div>
              <div className="relative z-10 p-8 xl:p-10">
                <p className="label-mono text-white/70">
                  {formatProjectCardMeta(project)}
                </p>
                <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-white xl:text-4xl">
                  {project.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
