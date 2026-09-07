"use client";

import { useMediaQuery } from "@react-hook/media-query";
import Link from "next/link";
import { useRef } from "react";
import HTMLFlipBook from "react-pageflip";

import { SiteLogo } from "@/components/site/SiteLogo";
import {
  getRenderBookIndex,
  type RenderBookPage,
} from "@/lib/data/render-books";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import { cn } from "@/lib/utils";

type FlipBookHandle = {
  pageFlip: () =>
    | {
        flip: (pageNum: number) => void;
        flipNext: (corner?: boolean) => void;
        flipPrev: (corner?: boolean) => void;
      }
    | undefined;
};

type ThreeDBookTestimonialProps = {
  title: string;
  location: string;
  pages: RenderBookPage[];
  /** `full` = dedicated /3d-docs page; `compact` = embedded preview sizes */
  variant?: "compact" | "full";
  className?: string;
};

export function ThreeDBookTestimonial({
  title,
  location,
  pages,
  variant = "compact",
  className,
}: ThreeDBookTestimonialProps) {
  const book = useRef<FlipBookHandle>(null);
  const isWide = useMediaQuery("(min-width: 640px)");
  const isLarge = useMediaQuery("(min-width: 1024px)");
  const reducedMotion = useReducedMotion();
  const indexEntries = getRenderBookIndex({ slug: "", pages });

  const handleFlipTo = (bookPage: number) => {
    book.current?.pageFlip()?.flip(bookPage);
  };

  const flippingTime = reducedMotion ? 0 : 800;
  // Landscape doubles page width — keep the spread inside the content column
  // so horizontal scrollbars never appear/disappear (blink).
  const bookWidth =
    variant === "full"
      ? isLarge
        ? 480
        : isWide
          ? 380
          : 300
      : isWide
        ? 420
        : 300;
  const bookHeight =
    variant === "full"
      ? isLarge
        ? 270
        : isWide
          ? 214
          : 380
      : isWide
        ? 236
        : 380;

  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center overflow-x-clip py-4",
        className
      )}
    >
      <div className="flex w-full max-w-full justify-center overflow-x-clip pb-2">
        <HTMLFlipBook
          ref={book}
          width={bookWidth}
          height={bookHeight}
          size="fixed"
          minWidth={280}
          maxWidth={variant === "full" ? 960 : 840}
          minHeight={200}
          maxHeight={variant === "full" ? 640 : 480}
          showCover
          usePortrait={!isWide}
          drawShadow
          flippingTime={flippingTime}
          startPage={0}
          startZIndex={0}
          autoSize={false}
          maxShadowOpacity={0.35}
          mobileScrollSupport={false}
          clickEventForward
          useMouseEvents
          swipeDistance={30}
          showPageCorners
          disableFlipByClick={false}
          className="max-w-full shadow-lg shadow-charcoal/10"
          style={{}}
        >
          {/* Cover */}
          <div className="box-border flex h-full w-full cursor-grab flex-col items-center justify-center border border-hairline bg-charcoal p-6 text-white sm:p-8">
            <SiteLogo
              tone="dark"
              className="h-7 w-[9rem] sm:h-9 sm:w-[12rem]"
            />
            <h3 className="mt-6 text-center font-serif text-xl leading-tight sm:mt-8 sm:text-2xl">
              {title}
            </h3>
            <p className="label-mono mt-2 text-xs text-white/60">{location}</p>
            <div className="mt-6 h-px w-12 bg-white/40" />
            <p className="mt-4 text-center text-xs text-white/75 sm:text-sm">
              3D documentation — flip to explore
            </p>
          </div>

          {/* Index */}
          <div className="box-border flex h-full w-full cursor-grab flex-col overflow-hidden bg-concrete-warm p-5 sm:p-6">
            <p className="label-mono text-xs text-steel-dark">Index</p>
            <ul className="mt-3 flex-1 space-y-1 overflow-y-auto overscroll-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {indexEntries.map((entry) => (
                <li key={entry.label}>
                  <button
                    type="button"
                    onClick={() => handleFlipTo(entry.pageIndex + 2)}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 border-b border-hairline py-1.5 text-left text-xs text-charcoal transition-colors hover:text-steel-dark sm:text-sm"
                  >
                    <span className="truncate">{entry.label}</span>
                    <span className="label-mono shrink-0 text-[10px] text-steel-dark">
                      {String(entry.pageIndex + 2).padStart(2, "0")}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Render pages */}
          {pages.map((page, index) => (
            <div
              key={page.src}
              className="relative box-border h-full w-full cursor-grab overflow-hidden bg-[#e8e8e8]"
            >
              <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-hairline bg-concrete-warm/95 px-3 py-1.5 backdrop-blur-sm">
                <span className="truncate text-xs text-steel-dark">
                  {page.label}
                </span>
                <span className="label-mono shrink-0 text-[10px] text-steel-dark">
                  {String(index + 2).padStart(2, "0")}
                </span>
              </div>
              {/* Plain <img>: next/image fill collapses to 0×0 inside pageflip pages */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={page.src}
                alt={`${title} — ${page.label}`}
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain object-center pt-8"
              />
            </div>
          ))}

          {/* Back cover */}
          <div className="box-border flex h-full w-full cursor-grab flex-col items-center justify-center border border-hairline bg-charcoal p-6 text-white sm:p-8">
            <h3 className="text-center font-serif text-2xl sm:text-3xl">
              Thank you
            </h3>
            <p className="mt-3 max-w-xs text-center text-xs text-white/70 sm:text-sm">
              Interested in a similar space? Let&apos;s discuss your project.
            </p>
            <Link
              href="/contact"
              className="label-mono mt-6 inline-flex min-h-11 items-center border border-white/30 px-5 text-xs text-white transition-colors hover:bg-white hover:text-charcoal"
            >
              Discuss a similar project
            </Link>
          </div>
        </HTMLFlipBook>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous page"
          onClick={() => book.current?.pageFlip()?.flipPrev()}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-charcoal transition-colors hover:bg-concrete-warm"
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next page"
          onClick={() => book.current?.pageFlip()?.flipNext()}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-charcoal transition-colors hover:bg-concrete-warm"
        >
          →
        </button>
      </div>
    </div>
  );
}

/** Alias matching the 21st.dev export name. */
export const Component = ThreeDBookTestimonial;
