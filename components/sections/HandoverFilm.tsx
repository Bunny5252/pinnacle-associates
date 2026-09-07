"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { siteImages } from "@/lib/data/images";
import { useReducedMotion } from "@/lib/gsap/useReducedMotion";
import { cn } from "@/lib/utils";

type HandoverFilmProps = {
  className?: string;
};

export function HandoverFilm({ className }: HandoverFilmProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root || reducedMotion) return;

    const syncPlayback = (visible: boolean) => {
      if (visible) {
        void video.play().catch(() => {
          /* autoplay may be blocked — poster remains */
        });
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        syncPlayback(entry.isIntersecting && entry.intersectionRatio >= 0.2);
      },
      { threshold: [0, 0.2, 0.4, 0.6], rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(root);

    const rect = root.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const visible =
      rect.top < vh * 0.88 && rect.bottom > vh * 0.12 && rect.height > 0;
    if (visible) syncPlayback(true);

    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative mx-auto w-full max-w-[22rem] overflow-hidden bg-[#151717] md:mx-0 md:max-h-[78vh] md:max-w-[26rem]",
        className
      )}
    >
      <div className="relative aspect-[9/16] w-full">
        {reducedMotion ? (
          <Image
            src={siteImages.handoverPoster}
            alt="Finished interior at handover — living room still"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 90vw, 26rem"
            priority={false}
          />
        ) : (
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            poster={siteImages.handoverPoster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Walkthrough of a finished interior at handover"
          >
            <source src={siteImages.handoverVideo} type="video/mp4" />
          </video>
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151717]/50 via-transparent to-transparent"
          aria-hidden
        />
      </div>
      <p className="label-mono absolute bottom-4 left-4 text-white/55">
        Film · 9:16
      </p>
    </div>
  );
}
