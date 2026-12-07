"use client";

import Link from "next/link";
import type { ComponentType, SVGProps } from "react";

import { Container } from "@/components/site/Container";
import { scrollPageToTop } from "@/lib/lenis-control";
import {
  footerNavItems,
  getFooterSocialLinks,
  siteConfig,
  type SocialLink,
} from "@/lib/site";

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M6.94 8.5H3.75V20h3.19V8.5zM5.34 4a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7zM20.25 20h-3.18v-5.6c0-1.33-.48-2.24-1.68-2.24-.92 0-1.46.62-1.7 1.21-.09.22-.11.52-.11.83V20H10.4s.04-9.55 0-10.54h3.18v1.49c.42-.65 1.18-1.58 2.87-1.58 2.1 0 3.8 1.37 3.8 4.32V20z" />
    </svg>
  );
}

const socialIcons: Partial<
  Record<SocialLink["id"], ComponentType<SVGProps<SVGSVGElement>>>
> = {
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
};

export function SiteFooter() {
  const socialLinks = getFooterSocialLinks();

  function scrollTop() {
    scrollPageToTop({ immediate: false, duration: 1.35, resetHero: false });
  }

  return (
    <footer className="bg-[#151717] text-white">
      <Container className="pt-16 pb-10 sm:pt-24 lg:pt-[7.5rem] lg:pb-12">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <h2 className="max-w-xl text-[clamp(1.75rem,3.5vw,2.25rem)] font-medium tracking-[-0.02em] leading-tight">
              Planning a project?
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

            <div className="mt-14 grid gap-8 sm:grid-cols-2">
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
            {socialLinks.length > 0 ? (
              <ul className="flex flex-wrap items-center gap-3">
                {socialLinks.map((item) => {
                  const Icon = socialIcons[item.id];
                  const iconClass =
                    "inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors";
                  const content = Icon ? (
                    <Icon className="size-5" aria-hidden />
                  ) : (
                    <span className="text-xs font-medium">{item.label}</span>
                  );

                  return (
                    <li key={item.id}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={item.label}
                          className={`${iconClass} hover:border-white hover:text-white`}
                        >
                          {content}
                        </a>
                      ) : (
                        <span
                          aria-label={`${item.label} coming soon`}
                          title={`${item.label} coming soon`}
                          className={`${iconClass} cursor-default opacity-55`}
                        >
                          {content}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </div>

        <p className="mt-16 text-[clamp(2.75rem,10vw,7.5rem)] font-semibold tracking-[-0.05em] leading-none text-white/90 lg:mt-24">
          PINNACLE
        </p>
        <p className="mt-3 text-sm font-medium tracking-[0.2em] text-white/55 uppercase">
          Civil construction and interior execution
        </p>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Pinnacle Associates, {siteConfig.location}. All rights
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
