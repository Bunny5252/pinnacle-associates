/**
 * Site image paths — populated by scripts/import-client-assets.sh
 *
 * FIND-style hero depth stack (Woblo layers in public/images/hero/):
 * - skyPlate: soft sky back plate (LCP)
 * - structure: building cutout (reused far + near)
 * - cloud / smoke: black-backed plates → mix-blend-mode: screen
 * Reduced-motion falls back to skyPlate only.
 *
 * Handover film (homepage, not hero): portrait loop from client walkthrough.
 * Service / process editorial pairings live in `lib/data/editorial.ts`.
 */
export const siteImages = {
  heroSkyPlate: "/images/hero/sky-plate.jpg",
  heroStructure: "/images/hero/structure.webp",
  heroCloud: "/images/hero/cloud.png",
  heroSmoke: "/images/hero/smoke.png",
  aboutPrimary: "/images/about/about-primary.jpg",
  aboutSecondary: "/images/about/about-secondary.jpg",
  handoverVideo: "/video/handover.mp4",
  handoverPoster: "/video/handover-poster.jpg",
  handoverVideoPoster: "/video/handover-video-poster.jpg",
} as const;

export const industrialImages = [
  "/images/industrial/industrial-01.jpg",
  "/images/industrial/industrial-02.jpg",
  "/images/industrial/industrial-03.jpg",
  "/images/industrial/industrial-04.jpg",
  "/images/industrial/industrial-05.jpg",
  "/images/industrial/industrial-06.jpg",
  "/images/industrial/industrial-07.jpg",
  "/images/industrial/industrial-08.jpg",
] as const;
