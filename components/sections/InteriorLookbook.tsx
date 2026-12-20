"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  getLookbookImage,
  getRoomCover,
  lookbookImages,
  lookbookRooms,
  type LookbookImage,
  type LookbookRoom,
} from "@/lib/data/lookbook";

import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import { lockPageScroll, unlockPageScroll } from "@/lib/lenis-control";
import { cn } from "@/lib/utils";

function StageSlide({
  image,
  direction,
  onFinish,
}: {
  image: LookbookImage;
  direction: 1 | -1;
  onFinish?: () => void;
}) {
  const [ready, setReady] = useState(false);
  return (
    <div
      aria-hidden={!!onFinish}
      className={cn(
        "absolute inset-0",
        onFinish && !ready && "invisible",
        onFinish && ready && "lookbook-slide"
      )}
      style={{ "--slide-from": direction === 1 ? "100%" : "-100%" } as React.CSSProperties}
      onAnimationEnd={onFinish}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 55vw"
        loading="eager"
        onLoad={() => setReady(true)}
      />
    </div>
  );
}

export function InteriorLookbook() {
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [displayImage, setDisplayImage] = useState(() => getRoomCover(lookbookRooms[0]!));
  const [slide, setSlide] = useState<{ image: LookbookImage; direction: 1 | -1 } | null>(null);
  const [hovering, setHovering] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const activeRoom = lookbookRooms[activeRoomIndex]!;
  const stageImageId = slide?.image.id ?? displayImage.id;

  const slideTo = useCallback((image: LookbookImage, direction: 1 | -1) => {
    if (reducedMotion || image.id === displayImage.id) {
      setSlide(null);
      setDisplayImage(image);
    } else {
      setSlide({ image, direction });
    }
  }, [displayImage.id, reducedMotion]);

  function selectRoom(room: LookbookRoom, index: number) {
    if (index === activeRoomIndex) return;
    setActiveRoomIndex(index);
    slideTo(getRoomCover(room), index > activeRoomIndex ? 1 : -1);
  }

  const cycleRoomImage = useCallback((direction: 1 | -1) => {
    const ids = activeRoom.imageIds;
    const current = ids.indexOf(stageImageId);
    const next = getLookbookImage(ids[(current + direction + ids.length) % ids.length]!);
    if (next) slideTo(next, direction);
  }, [activeRoom, slideTo, stageImageId]);

  useEffect(() => {
    if (!hovering || reducedMotion || slide || lightboxIndex !== null || activeRoom.imageIds.length < 2) return;
    const timer = window.setTimeout(() => cycleRoomImage(1), 2200);
    return () => window.clearTimeout(timer);
  }, [hovering, reducedMotion, slide, lightboxIndex, activeRoom, cycleRoomImage]);

  const openLightbox = useCallback(
    (imageId: string, trigger?: HTMLElement | null) => {
      const index = lookbookImages.findIndex((image) => image.id === imageId);
      if (index < 0) return;
      if (trigger) triggerRef.current = trigger;
      setLightboxIndex(index);
    },
    []
  );

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeLightbox();
        return;
      }
      if (event.key === "ArrowRight") {
        setLightboxIndex((current) =>
          current === null ? null : (current + 1) % lookbookImages.length
        );
        return;
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((current) =>
          current === null
            ? null
            : (current - 1 + lookbookImages.length) % lookbookImages.length
        );
        return;
      }
      if (event.key === "Tab") {
        const focusables = [
          closeRef.current,
          prevRef.current,
          nextRef.current,
        ].filter(Boolean) as HTMLButtonElement[];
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
  }, [lightboxIndex, closeLightbox]);

  return (
    <div className="mt-12 md:mt-16">
      <div className="mb-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
        {lookbookRooms.map((room, index) => {
          const cover = getRoomCover(room);
          const active = index === activeRoomIndex;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => selectRoom(room, index)}
              className={cn(
                "relative h-44 w-32 shrink-0 snap-start overflow-hidden border transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                active ? "border-charcoal" : "border-hairline opacity-80"
              )}
              aria-pressed={active}
              aria-label={`Show ${room.label}`}
            >
              <Image
                src={cover.src}
                alt=""
                fill
                className="object-cover"
                sizes="128px"
              />
              <span className="absolute inset-x-0 bottom-0 bg-overlay/70 px-2 py-2 text-left">
                <span className="label-mono text-[0.65rem] text-white/90">
                  {String(index + 1).padStart(2, "0")} · {room.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        <nav
          className="hidden md:block lg:col-span-4"
          aria-label="Lookbook rooms"
        >
          <ul className="divide-y divide-[rgba(50,56,51,0.12)] border-y border-hairline">
            {lookbookRooms.map((room, index) => {
              const active = index === activeRoomIndex;
              return (
                <li key={room.id}>
                  <button
                    type="button"
                    onClick={() => selectRoom(room, index)}
                    onPointerEnter={(event) => {
                      if (event.pointerType !== "mouse") return;
                      selectRoom(room, index);
                      setHovering(true);
                    }}
                    onPointerLeave={() => setHovering(false)}
                    className={cn(
                      "group flex w-full cursor-pointer flex-col gap-1 py-5 text-left transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-6",
                      active ? "bg-ivory/60" : "hover:bg-ivory/40"
                    )}
                    aria-current={active ? "true" : undefined}
                  >
                    <span className="label-mono text-steel-dark">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span
                        className={cn(
                          "block text-lg font-medium tracking-[-0.02em] md:text-xl",
                          active ? "text-charcoal" : "text-steel-dark"
                        )}
                      >
                        {room.label}
                      </span>
                      <span className="mt-1 block max-w-xs text-sm text-steel-dark">
                        {room.caption}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="lg:col-span-8">
          <p className="label-mono mb-3 text-steel-dark md:hidden">
            {String(activeRoomIndex + 1).padStart(2, "0")} · {activeRoom.label}
          </p>
          <p className="mb-4 max-w-md text-sm text-steel-dark md:hidden">
            {activeRoom.caption}
          </p>

          <button
            type="button"
            onClick={(event) => openLightbox(displayImage.id, event.currentTarget)}
            className="relative block aspect-[4/5] max-h-[70vh] w-full cursor-zoom-in overflow-hidden border border-hairline bg-ivory"
            aria-label={`Open gallery: ${displayImage.alt}`}
          >
            <StageSlide key={displayImage.id} image={displayImage} direction={1} />
            {slide && (
              <StageSlide
                key={slide.image.id}
                image={slide.image}
                direction={slide.direction}
                onFinish={() => {
                  setDisplayImage(slide.image);
                  setSlide(null);
                }}
              />
            )}
          </button>

          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="label-mono text-steel-dark">
              {activeRoom.label} ·{" "}
              {Math.max(1, activeRoom.imageIds.indexOf(stageImageId) + 1)}/
              {activeRoom.imageIds.length}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => cycleRoomImage(-1)}
                aria-label="Previous photo in room"
                className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-charcoal transition-colors duration-500 hover:bg-ivory"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => cycleRoomImage(1)}
                aria-label="Next photo in room"
                className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-charcoal transition-colors duration-500 hover:bg-ivory"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {lightboxIndex !== null ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Interior lookbook gallery"
          onClick={closeLightbox}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={closeLightbox}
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
              setLightboxIndex(
                (lightboxIndex - 1 + lookbookImages.length) %
                  lookbookImages.length
              );
            }}
            className="absolute left-4 top-1/2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white hover:bg-ivory/10"
          >
            ←
          </button>
          <button
            ref={nextRef}
            type="button"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % lookbookImages.length);
            }}
            className="absolute right-4 top-1/2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white hover:bg-ivory/10 md:right-20"
          >
            →
          </button>
          <div
            className="relative h-[70vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={lookbookImages[lightboxIndex]!.src}
              alt={lookbookImages[lightboxIndex]!.alt}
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
            {lightboxIndex + 1} / {lookbookImages.length}
          </p>
        </div>
      ) : null}
    </div>
  );
}
