export type RenderBookPage = {
  src: string;
  label: string;
};

export type RenderBook = {
  slug: string;
  pages: RenderBookPage[];
};

/**
 * Build interior pages from PDF slides.
 * `sectionTitles` = 1-based PDF page numbers that are room title cards (skip those).
 * Following slides inherit that room label until the next section title.
 */
function pages(
  slug: string,
  start: number,
  end: number,
  sectionTitles: Record<number, string>
): RenderBookPage[] {
  let current = "Render";
  const result: RenderBookPage[] = [];

  for (let n = start; n <= end; n += 1) {
    if (sectionTitles[n]) {
      current = sectionTitles[n];
      // Skip PowerPoint section-title slides (white card + room name only).
      continue;
    }

    const fallback = `View ${String(result.length + 1).padStart(2, "0")}`;
    result.push({
      src: `/images/renders/${slug}/${String(n).padStart(2, "0")}.jpg`,
      label: current === "Render" ? fallback : current,
    });
  }

  return result;
}

/**
 * Interior flip-book pages for projects with 3D PDF documentation.
 * Skips the vendor title slide, section-title cards, and trailing “Thank you”.
 */
export const renderBooks: Record<string, RenderBook> = {
  "bhatiyawala-residence": {
    slug: "bhatiyawala-residence",
    pages: pages("bhatiyawala-residence", 2, 14, {}),
  },
  "hakimi-tower": {
    slug: "hakimi-tower",
    pages: pages("hakimi-tower", 2, 21, {
      2: "Living Room",
      6: "Kitchen",
      10: "Majlis Room",
      13: "Bedroom 1",
      16: "Bedroom 2",
      19: "Bedroom 3",
    }),
  },
  "haidery-tower": {
    slug: "haidery-tower",
    pages: pages("haidery-tower", 2, 16, {
      2: "Living Room",
      6: "Majlis Room",
      9: "Master Bedroom",
      11: "Daughter's Bedroom",
      14: "Kitchen",
    }),
  },
  "taheri-hall": {
    slug: "taheri-hall",
    pages: pages("taheri-hall", 2, 10, {}),
  },
};

export function getRenderBook(slug: string): RenderBook | undefined {
  return renderBooks[slug];
}

/** Unique room entries for the book index (first page of each label). */
export function getRenderBookIndex(
  book: RenderBook
): { label: string; pageIndex: number }[] {
  const seen = new Set<string>();
  const entries: { label: string; pageIndex: number }[] = [];

  book.pages.forEach((page, index) => {
    if (seen.has(page.label)) return;
    seen.add(page.label);
    entries.push({ label: page.label, pageIndex: index });
  });

  return entries;
}
