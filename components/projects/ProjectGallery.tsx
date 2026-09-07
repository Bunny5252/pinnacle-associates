"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { lockPageScroll, unlockPageScroll } from "@/lib/lenis-control";
import { cn } from "@/lib/utils";

type ProjectGalleryProps = {
  images: string[];
  title: string;
};

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % images.length
        );
        return;
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + images.length) % images.length
        );
        return;
      }
      if (event.key === "Tab") {
        const focusables = [closeRef.current, prevRef.current, nextRef.current].filter(
          Boolean
        ) as HTMLButtonElement[];
        if (focusables.length === 0) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        const active = document.activeElement;
        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    lockPageScroll();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      unlockPageScroll();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, images.length]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            aria-expanded={activeIndex === index}
            aria-label={`Open ${title} photo ${index + 1}`}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setActiveIndex(index);
            }}
            className={cn(
              "relative aspect-[4/3] cursor-pointer overflow-hidden border border-hairline",
              index === 0 && "col-span-2 row-span-2 aspect-[16/10] sm:col-span-2"
            )}
          >
            <Image
              src={src}
              alt={`${title} — photo ${index + 1}`}
              fill
              className="object-cover transition-transform duration-300 hover:scale-[1.02]"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </button>
        ))}
      </div>

      {activeIndex !== null ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          onClick={close}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="label-mono absolute right-4 top-4 min-h-11 cursor-pointer border border-off-white/30 px-4 py-2 text-off-white"
          >
            Close
          </button>
          <button
            ref={prevRef}
            type="button"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + images.length) % images.length
              );
            }}
            className="absolute left-4 top-1/2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
          >
            ←
          </button>
          <button
            ref={nextRef}
            type="button"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + 1) % images.length);
            }}
            className="absolute right-4 top-1/2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10 md:right-20"
          >
            →
          </button>
          <div
            className="relative h-[70vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={images[activeIndex]!}
              alt={`${title} — photo ${activeIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
          <p
            className="label-mono absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70"
            aria-live="polite"
          >
            {activeIndex + 1} / {images.length}
          </p>
        </div>
      ) : null}
    </>
  );
}
