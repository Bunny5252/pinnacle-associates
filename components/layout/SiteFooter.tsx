"use client";

import Link from "next/link";

import { Container } from "@/components/site/Container";
import { scrollPageToTop } from "@/lib/lenis-control";
import { footerNavItems, getActiveSocialLinks, siteConfig } from "@/lib/site";

export function SiteFooter() {
  function scrollTop() {
    scrollPageToTop({ immediate: false, duration: 1.35, resetHero: false });
  }

  return (
    <footer className="bg-[#151717] text-white">
      <Container className="pt-16 pb-10 sm:pt-24 lg:pt-[7.5rem] lg:pb-12">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <h2 className="max-w-xl text-[clamp(1.75rem,3.5vw,2.25rem)] font-medium tracking-[-0.02em] leading-tight">
              Ready to start a project?
            </h2>
            <Link
              href="/contact"
              className="group btn-text-roll mt-8 inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-white px-8 text-base font-medium text-[#151717] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-x-[1.02]"
            >
              <span className="btn-text-roll-inner">
                <span>Start a project</span>
                <span aria-hidden>Start a project</span>
              </span>
              <span aria-hidden>→</span>
            </Link>

            <div className="mt-14 grid gap-8 sm:grid-cols-3">
            <div>
              <p className="text-sm text-white/55">Head Office</p>
              <p className="mt-2 text-base font-medium leading-snug tracking-[-0.01em]">
                {siteConfig.address}
              </p>
            </div>
            <div>
              <p className="text-sm text-white/55">Email Us</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-underline mt-2 inline-block text-lg font-medium tracking-[-0.01em]"
              >
                {siteConfig.email}
              </a>
            </div>
            <div>
              <p className="text-sm text-white/55">Call Us</p>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-2 block text-lg font-medium tracking-[-0.01em] transition-opacity hover:opacity-70"
                >
                  {siteConfig.phone}
                </a>
                <a
                  href={siteConfig.phoneSecondaryHref}
                  className="mt-1 block text-base font-medium text-white/70 transition-opacity hover:opacity-100"
                >
                  {siteConfig.phoneSecondary}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10">
            <ul className="space-y-4">
              {footerNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group btn-text-roll inline-block text-[clamp(1.75rem,3vw,2rem)] font-medium tracking-[-0.02em] leading-none text-white"
                  >
                    <span className="btn-text-roll-inner">
                      <span>{item.label}</span>
                      <span aria-hidden>{item.label}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {getActiveSocialLinks().length > 0 ? (
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base font-medium text-white/70">
                {getActiveSocialLinks().map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline inline-flex min-h-11 items-center hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <p className="mt-16 text-[clamp(2.75rem,10vw,7.5rem)] font-semibold tracking-[-0.05em] leading-none text-white/90 lg:mt-24">
          PINNACLE
        </p>
        <p className="mt-3 text-sm font-medium tracking-[0.2em] text-white/55 uppercase">
          Associates — Built to Endure
        </p>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Pinnacle Associates — {siteConfig.location}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link href="/contact" className="link-underline inline-flex min-h-11 items-center hover:text-white/70">
              Contact
            </Link>
            <Link
              href="/projects"
              className="link-underline inline-flex min-h-11 items-center hover:text-white/70"
            >
              Projects
            </Link>
            <Link href="/privacy" className="link-underline inline-flex min-h-11 items-center hover:text-white/70">
              Privacy
            </Link>
            <Link href="/terms" className="link-underline inline-flex min-h-11 items-center hover:text-white/70">
              Terms
            </Link>
            <button
              type="button"
              onClick={scrollTop}
              className="link-underline inline-flex min-h-11 cursor-pointer items-center text-left hover:text-white/70"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
