export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Industrial"
  | "Infrastructure"
  | "Interior";

export type ProjectFilter = "All" | ProjectCategory;

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  client: string;
  scope: string;
  /** Optional long-form copy for SEO and project detail pages. */
  description?: string;
  coverImage: string;
  gallery: string[];
  pdfRender?: string;
  featured: boolean;
  aspect: "16/9" | "4/5" | "1/1" | "3/4";
  gridClass: string;
  /** When false, omitted from project grids/filters (hub pages). Default true. */
  listed?: boolean;
  /** Flat/unit projects under a tower or parent package. */
  parentSlug?: string;
};

/** Commercial and Infrastructure kept in the category union for later; hidden from filters until assets exist. */
export const projectFilters: ProjectFilter[] = [
  "All",
  "Residential",
  "Industrial",
  "Interior",
];

function cover(path: string): string {
  return `/images/projects/${path}`;
}

function gallery(
  slug: string,
  coverFile: string,
  folderCount?: number
): string[] {
  const base = cover(coverFile);
  if (!folderCount) {
    return [base];
  }

  const extras = Array.from({ length: folderCount }, (_, index) => {
    const num = String(index + 1).padStart(2, "0");
    return `/images/projects/${slug}/${num}.jpg`;
  });

  return [base, ...extras];
}

export const projects: Project[] = [
  {
    slug: "bhatiyawala-residence",
    title: "Bhatiyawala Residence",
    category: "Residential",
    location: "Dahod",
    year: "2023",
    client: "Bhatiyawala Family",
    scope: "Private residence, full build",
    description:
      "A private residence for the Bhatiyawala Family, completed in 2023. The package covered excavation, RCC frame, finishes, and a documented snag close-out.",
    coverImage: cover("bhatiyawala-residence-01.jpg"),
    gallery: gallery("bhatiyawala-residence", "bhatiyawala-residence-01.jpg", 22),
    pdfRender: "/documents/bhatiyawala-residence.pdf",
    featured: true,
    aspect: "4/5",
    gridClass: "md:row-span-2",
  },
  {
    slug: "hakimi-tower",
    title: "Hakimi Tower",
    category: "Residential",
    location: "Dahod",
    year: "2024",
    client: "Hakimi Group",
    scope: "Residential tower, interior units",
    description:
      "Hakimi Tower for the Hakimi Group. Open a flat below for the interior photography from units 404 and 504. Structure documentation and the 3D render set live on this tower page.",
    coverImage: cover("hakimi-tower-01.jpg"),
    gallery: [],
    pdfRender: "/documents/hakimi-tower-dahod.pdf",
    featured: false,
    listed: false,
    aspect: "4/5",
    gridClass: "md:row-span-2",
  },
  {
    slug: "hakimi-404",
    title: "Hakimi 404",
    category: "Interior",
    location: "Hakimi Tower, Dahod",
    year: "2024",
    client: "Hakimi Group",
    scope: "Flat interior fit-out",
    description:
      "Flat 404 in Hakimi Tower. Warm living spaces, kitchen adjacency, and finished bedrooms photographed after interior fit-out for the Hakimi Group.",
    coverImage: cover("hakimi-404-01.jpg"),
    gallery: gallery("hakimi-404", "hakimi-404-01.jpg", 27),
    featured: true,
    parentSlug: "hakimi-tower",
    aspect: "4/5",
    gridClass: "md:row-span-2",
  },
  {
    slug: "hakimi-504",
    title: "Hakimi 504",
    category: "Interior",
    location: "Hakimi Tower, Dahod",
    year: "2024",
    client: "Hakimi Group",
    scope: "Flat interior fit-out",
    description:
      "Flat 504 in Hakimi Tower. Neutral living rooms, arched feature walls, and bedroom joinery from the interior package delivered for the Hakimi Group.",
    coverImage: cover("hakimi-504-01.jpg"),
    gallery: gallery("hakimi-504", "hakimi-504-01.jpg", 18),
    featured: true,
    parentSlug: "hakimi-tower",
    aspect: "4/5",
    gridClass: "md:row-span-2",
  },
  {
    slug: "haidery-tower",
    title: "Haidery Tower",
    category: "Residential",
    location: "Dahod",
    year: "2024",
    client: "Haidery Developers",
    scope: "Residential tower, RCC structure",
    description:
      "Haidery Tower for Haidery Developers (2024). The focus was RCC structure: pour inspections, floor construction, and weekly progress tracking against the programme.",
    coverImage: cover("haidery-01.jpg"),
    gallery: gallery("haidery-tower", "haidery-01.jpg", 11),
    pdfRender: "/documents/haidery-tower-dahod.pdf",
    featured: true,
    aspect: "16/9",
    gridClass: "md:col-span-2",
  },
  {
    slug: "taheri-hall",
    title: "Taheri Hall",
    category: "Residential",
    location: "Dahod",
    year: "2022",
    client: "Taheri Trust",
    scope: "Hall residence, fit-out",
    description:
      "Taheri Hall for Taheri Trust (2022). Structural coordination, construction, and finishes for a hall residence package with accompanying 3D documentation.",
    coverImage: cover("taheri-hall-01.jpg"),
    gallery: gallery("taheri-hall", "taheri-hall-01.jpg", 16),
    pdfRender: "/documents/taheri-hall-residence.pdf",
    featured: true,
    aspect: "16/9",
    gridClass: "",
  },
  {
    slug: "industrial-projects",
    title: "Industrial Projects",
    category: "Industrial",
    location: "Dahod Region",
    year: "2024",
    client: "Confidential",
    scope: "Industrial shed, drone survey, site documentation",
    description:
      "Drone survey and site documentation for a confidential industrial client (2024). The record covers the steel frame, the finished shed, rooftop solar, and site conditions from first structure through handover.",
    coverImage: cover("industrial-projects-01.jpg"),
    gallery: gallery(
      "industrial-documentation",
      "industrial-projects-01.jpg",
      17
    ),
    featured: false,
    aspect: "16/9",
    gridClass: "md:col-span-2",
  },
  {
    slug: "umrethwala-residence",
    title: "Umrethwala Residence",
    category: "Interior",
    location: "Ahmedabad",
    year: "2024",
    client: "Umrethwala Family",
    scope: "Residential interior",
    description:
      "An interior package in Ahmedabad for the Umrethwala Family (2024). Client photography is still pending, so a placeholder is shown until those images arrive.",
    coverImage: cover("umrethwala-residence-placeholder.jpg"),
    gallery: [cover("umrethwala-residence-placeholder.jpg")],
    featured: false,
    aspect: "3/4",
    gridClass: "",
  },
];

/** Home market — omit from dense grid chips so every card does not repeat the city. */
const HOME_CITY = "Dahod";

/** Card/list chip location; full `project.location` stays on detail pages. */
export function formatProjectCardLocation(location: string): string | null {
  const trimmed = location.trim();
  if (!trimmed || trimmed === HOME_CITY) return null;
  if (trimmed === `${HOME_CITY} Region`) return "Regional site";
  const suffix = `, ${HOME_CITY}`;
  if (trimmed.endsWith(suffix)) {
    const withoutCity = trimmed.slice(0, -suffix.length).trim();
    return withoutCity || null;
  }
  return trimmed;
}

export function formatProjectCardMeta(
  project: Pick<Project, "location" | "year">
): string {
  const loc = formatProjectCardLocation(project.location);
  return loc ? `${loc} · ${project.year}` : project.year;
}

export function isProjectListed(project: Project): boolean {
  return project.listed !== false;
}

export function getListedProjects(): Project[] {
  return projects.filter(isProjectListed);
}

export const featuredProjects = getListedProjects().filter(
  (project) => project.featured
);

export function projectFilterLabel(filter: ProjectFilter): string {
  return filter === "All" ? "All projects" : filter;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getChildProjects(parentSlug: string): Project[] {
  return projects.filter((project) => project.parentSlug === parentSlug);
}

export function getSiblingProjects(slug: string): Project[] {
  const project = getProjectBySlug(slug);
  if (!project?.parentSlug) return [];
  return getChildProjects(project.parentSlug).filter(
    (sibling) => sibling.slug !== slug
  );
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const listed = getListedProjects();
  const index = listed.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? listed[index - 1]! : null,
    next: index < listed.length - 1 ? listed[index + 1]! : null,
  };
}

/** @deprecated Use slug — kept for migration */
export type ProjectItem = Project & { id: string; meta: string; image?: string };
