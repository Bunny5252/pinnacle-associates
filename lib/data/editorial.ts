/**
 * Editorial photography keyed to Services / Process copy —
 * construction phases get construction photos; interiors only for
 * renovation outcomes and handover.
 */

export type EditorialImage = {
  src: string;
  alt: string;
};

export const serviceImages = {
  residential: {
    src: "/images/editorial/service-residential.jpg",
    alt: "Completed residential facade — Fakhri Villa, Dahod",
  },
  commercial: {
    src: "/images/editorial/service-commercial.jpg",
    alt: "Aerial view of a commercial steel-frame building under construction",
  },
  structural: {
    src: "/images/editorial/service-structural.jpg",
    alt: "Close-up of structural steel columns and bolted connections on site",
  },
  renovation: {
    src: "/images/editorial/service-renovation.jpg",
    alt: "Finished living room after renovation and interior retrofit",
  },
  supervision: {
    src: "/images/editorial/service-supervision.jpg",
    alt: "Site crew working on the steel frame during supervised construction",
  },
  turnkey: {
    src: "/images/editorial/service-turnkey.jpg",
    alt: "Fully delivered residential living space after turnkey handover",
  },
} as const satisfies Record<string, EditorialImage>;

export type ServiceImageId = keyof typeof serviceImages;

export const processImages = {
  consultation: {
    src: "/images/editorial/process-consultation.jpg",
    alt: "Open construction site and plot prepared for assessment",
  },
  planning: {
    src: "/images/editorial/process-planning.jpg",
    alt: "3D planning render of a residential master bedroom",
  },
  execution: {
    src: "/images/editorial/process-execution.jpg",
    alt: "Steel structure under active construction — execution phase",
  },
  handover: {
    src: "/images/editorial/process-handover.jpg",
    alt: "Polished living room ready for client handover",
  },
} as const satisfies Record<string, EditorialImage>;

export type ProcessImageId = keyof typeof processImages;

export const aboutTeaserImage: EditorialImage = {
  src: "/images/editorial/about-teaser.jpg",
  alt: "Industrial steel frame rising on a Dahod construction site",
};
