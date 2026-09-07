/**
 * Interior handover lookbook — one finished apartment photoset (MKG / Notions).
 * Paths populated by scripts/import-client-assets.sh → public/images/lookbook/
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

function look(id: string): string {
  return `/images/lookbook/${id}.jpg`;
}

const LANDSCAPE = new Set(["MKG_5083", "MKG_5108", "MKG_5185"]);

function img(
  id: string,
  alt: string,
  aspect?: LookbookImage["aspect"]
): LookbookImage {
  return {
    id,
    src: look(id),
    alt,
    aspect: aspect ?? (LANDSCAPE.has(id) ? "landscape" : "portrait"),
  };
}

/** All imported stills — lightbox order. */
export const lookbookImages: LookbookImage[] = [
  img("MKG_5179", "Apartment entrance with wood door and tiled name niche"),
  img("MKG_5083", "Bedroom corner with fluted wardrobe and wood door"),
  img("MKG_5108", "Living room with mustard sofa and tiled coffee tables"),
  img("MKG_5185", "Media wall with floating console and spherical floor lamp"),
  img("MKG_5145", "Living seating with mustard and terracotta sofas"),
  img("MKG_5151", "Living room looking toward kitchen breakfast bar"),
  img("MKG_5129", "Lounge chair against abstract mural wall"),
  img("MKG_5161", "Lounge reading nook with brass floor lamp"),
  img("MKG_5147", "Living room overview with tiled tables and mural"),
  img("MKG_5061", "Bedroom with fluted wall panels and recessed niche"),
  img("MKG_5115", "Bedroom with terracotta headboard wall and artwork"),
  img("MKG_5165", "Bedroom detail with textured throw and niche sculpture"),
  img("MKG_5068", "Bedroom ambient lighting and fluted wardrobe"),
  img("MKG_5073", "Bedroom corner with wall sconce and nightstand"),
  img("MKG_5076", "Bedroom with mirror reflection and sheer curtains"),
  img("MKG_5121", "Bedroom with botanical art and fluted wardrobe"),
  img("MKG_5125", "Bedroom night lighting and tiled niche shelves"),
  img("MKG_5134", "Bedroom with soft daylight and waffle-knit throw"),
  img("MKG_5137", "Bedroom headboard detail with lychee styling"),
  img("MKG_5140", "Living room coffee tables and ceramic vessels"),
  img("MKG_5158", "Bedroom with vertical mirror and open shelving"),
  img("MKG_5162", "Living room tiled tables close-up"),
  img("MKG_5170", "Bedroom soft morning light through sheer curtains"),
  img("MKG_5173", "Bedroom detail with quilted bedding"),
  img("MKG_5175", "Bedroom ambient sconce and stone nightstand objects"),
  img("MKG_5182", "Living room with pendant globes and grid wall panel"),
  img("MKG_5190", "Bedroom fluted panels and recessed shelving"),
];

export const lookbookById: Record<string, LookbookImage> = Object.fromEntries(
  lookbookImages.map((image) => [image.id, image])
);

export const lookbookRooms: LookbookRoom[] = [
  {
    id: "arrival",
    label: "Arrival",
    caption: "Threshold and storage — wood grain, tile, quiet hardware.",
    coverId: "MKG_5179",
    imageIds: ["MKG_5179", "MKG_5083"],
  },
  {
    id: "living",
    label: "Living",
    caption: "Seating, light, and the geometry of custom tables.",
    coverId: "MKG_5108",
    imageIds: ["MKG_5108", "MKG_5185", "MKG_5145", "MKG_5151"],
  },
  {
    id: "lounge",
    label: "Lounge",
    caption: "A quieter corner — mural, leather, evening light.",
    coverId: "MKG_5129",
    imageIds: ["MKG_5129", "MKG_5161", "MKG_5147"],
  },
  {
    id: "sleep",
    label: "Sleep",
    caption: "Fluted panels, soft textiles, niches for the everyday.",
    coverId: "MKG_5061",
    imageIds: ["MKG_5061", "MKG_5115", "MKG_5165"],
  },
];

/** Stage / room carousel — curated 12. */
export const lookbookStageIds: string[] = lookbookRooms.flatMap(
  (room) => room.imageIds
);

export function getLookbookImage(id: string): LookbookImage | undefined {
  return lookbookById[id];
}

export function getRoomCover(room: LookbookRoom): LookbookImage {
  return lookbookById[room.coverId] ?? lookbookImages[0]!;
}
