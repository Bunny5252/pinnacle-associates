/**
 * Interior handover lookbook — curated room shuffle from delivered project photos.
 */

export type LookbookImage = {
  id: string;
  src: string;
  alt: string;
  aspect: "portrait" | "landscape";
};

export type LookbookRoom = {
  id: string;
  label: string;
  caption: string;
  coverId: string;
  imageIds: string[];
};

function projectImg(
  id: string,
  src: string,
  alt: string,
  aspect: LookbookImage["aspect"] = "portrait"
): LookbookImage {
  return { id, src, alt, aspect };
}

/** All stills used by the room shuffle + lightbox. */
export const lookbookImages: LookbookImage[] = [
  // Bedroom
  projectImg(
    "bedroom-haidery-01",
    "/images/projects/haidery-tower/01.jpg",
    "Bedroom with wood alcove and blue headboard"
  ),
  projectImg(
    "bedroom-haidery-02",
    "/images/projects/haidery-tower/02.jpg",
    "Bedroom with arched bird mural and tailored bedding"
  ),
  projectImg(
    "bedroom-hakimi-504-03",
    "/images/projects/hakimi-504/03.jpg",
    "Bedroom with wood slat wall and soft daylight"
  ),
  projectImg(
    "bedroom-taheri-11",
    "/images/projects/taheri-hall/11.jpg",
    "Bedroom with mustard headboard and botanical mural"
  ),
  // Living
  projectImg(
    "living-haidery-07",
    "/images/projects/haidery-tower/07.jpg",
    "Living room with brown sofa and marble coffee table"
  ),
  projectImg(
    "living-haidery-09",
    "/images/projects/haidery-tower/09.jpg",
    "Living media wall with shelving and floating console"
  ),
  projectImg(
    "living-hakimi-404-05",
    "/images/projects/hakimi-404/05.jpg",
    "Living room with mustard sofa and tiled tables"
  ),
  projectImg(
    "living-hakimi-504-01",
    "/images/projects/hakimi-504/01.jpg",
    "Living room with green chair and arched doorway"
  ),
  projectImg(
    "living-hakimi-504-11",
    "/images/projects/hakimi-504/11.jpg",
    "Living room with cream sectional and arched feature wall"
  ),
  projectImg(
    "living-hakimi-504-12",
    "/images/projects/hakimi-504/12.jpg",
    "Living seating with green armchair and track lighting"
  ),
  // Entrance
  projectImg(
    "entrance-hakimi-404-16",
    "/images/projects/hakimi-404/16.jpg",
    "Apartment entrance with wood door and tiled name niche"
  ),
  // Kitchen
  projectImg(
    "kitchen-bhatiyawala-18",
    "/images/projects/bhatiyawala-residence/18.jpg",
    "Kitchen with blue cabinetry and herringbone backsplash"
  ),
  projectImg(
    "kitchen-bhatiyawala-19",
    "/images/projects/bhatiyawala-residence/19.jpg",
    "Kitchen with sage cabinets and wooden breakfast bar"
  ),
  projectImg(
    "kitchen-hakimi-404-01",
    "/images/projects/hakimi-404/01.jpg",
    "Kitchen with sage cabinets and window light"
  ),
  projectImg(
    "kitchen-hakimi-404-02",
    "/images/projects/hakimi-404/02.jpg",
    "Kitchen overview with cooktop and glass cabinets"
  ),
  projectImg(
    "kitchen-taheri-08",
    "/images/projects/taheri-hall/08.jpg",
    "Kitchen with blue cabinets and black chimney hood"
  ),
];

export const lookbookById: Record<string, LookbookImage> = Object.fromEntries(
  lookbookImages.map((image) => [image.id, image])
);

export const lookbookRooms: LookbookRoom[] = [
  {
    id: "bedroom",
    label: "Bedroom",
    caption:
      "Soft textures, layered lighting, and tailored storage for everyday comfort.",
    coverId: "bedroom-haidery-01",
    imageIds: [
      "bedroom-haidery-01",
      "bedroom-haidery-02",
      "bedroom-hakimi-504-03",
      "bedroom-taheri-11",
    ],
  },
  {
    id: "living",
    label: "Living",
    caption: "Seating, light, and the geometry of custom tables.",
    coverId: "living-hakimi-404-05",
    imageIds: [
      "living-hakimi-404-05",
      "living-haidery-07",
      "living-haidery-09",
      "living-hakimi-504-01",
      "living-hakimi-504-11",
      "living-hakimi-504-12",
    ],
  },
  {
    id: "entrance",
    label: "Entrance",
    caption: "First impression at the door: wood, tile, and a finished threshold.",
    coverId: "entrance-hakimi-404-16",
    imageIds: ["entrance-hakimi-404-16"],
  },
  {
    id: "kitchen",
    label: "Kitchen",
    caption:
      "Warm cabinetry, a practical breakfast bar, and a clean connection to the living area.",
    coverId: "kitchen-bhatiyawala-18",
    imageIds: [
      "kitchen-bhatiyawala-18",
      "kitchen-bhatiyawala-19",
      "kitchen-hakimi-404-01",
      "kitchen-hakimi-404-02",
      "kitchen-taheri-08",
    ],
  },
];

/** Stage / room carousel order follows room groups. */
export const lookbookStageIds: string[] = lookbookRooms.flatMap(
  (room) => room.imageIds
);

export function getLookbookImage(id: string): LookbookImage | undefined {
  return lookbookById[id];
}

export function getRoomCover(room: LookbookRoom): LookbookImage {
  return lookbookById[room.coverId] ?? lookbookImages[0]!;
}
