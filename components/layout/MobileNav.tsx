"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { SiteLogo } from "@/components/site/SiteLogo";
import { Button } from "@/components/ui/button";
import {
  lockPageScroll,
  scrollPageToTop,
  unlockPageScroll,
} from "@/lib/lenis-control";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;

    lockPageScroll();
    firstLinkRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      unlockPageScroll();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 bg-heading lg:hidden",
        open ? "block" : "hidden"
      )}
      aria-hidden={!open}
    >
      <div className="flex h-full flex-col px-6 py-6">
        <div className="flex items-start justify-between gap-4">
          <Link
            href="/"
            scroll
            onClick={() => {
              onClose();
              scrollPageToTop({ immediate: true, resetHero: true });
            }}
            className="mt-1 shrink-0"
            aria-label="Pinnacle Associates home"
            tabIndex={open ? undefined : -1}
          >
            <SiteLogo tone="dark" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-white/30 px-5 py-2.5 text-sm font-medium text-white"
            aria-label="Close menu"
            tabIndex={open ? undefined : -1}
          >
            Close
          </button>
        </div>

        <nav className="mt-16 flex flex-1 flex-col gap-5" aria-label="Mobile">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              ref={index === 0 ? firstLinkRef : undefined}
              href={item.href}
              onClick={onClose}
              className="text-section text-white"
              tabIndex={open ? undefined : -1}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button
          render={<Link href="/contact" onClick={onClose} tabIndex={open ? undefined : -1} />}
          size="lg"
          className="w-full border-white/40 hover:border-white/70 bg-near-black text-white hover:bg-heading"
        >
          Get a Quote
        </Button>
      </div>
    </div>
  );
}
