export type ProjectCategory =
  | "Residential"
  | "Commercial"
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
};

export const projectFilters: ProjectFilter[] = [
  "All",
  "Residential",
  "Commercial",
  "Infrastructure",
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
    scope: "Private residence · full build",
    description:
      "Bhatiyawala Residence is a residential project in Dahod (2023) for the Bhatiyawala Family. Scope: private residence · full build — excavation, RCC frame, finishes, and documented handover. Partners supervised critical structural stages through keys.",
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
    category: "Commercial",
    location: "Dahod",
    year: "2024",
    client: "Hakimi Group",
    scope: "Multi-storey commercial tower",
    description:
      "Hakimi Tower is a commercial project in Dahod (2024) for the Hakimi Group. Scope: multi-storey commercial tower — structural RCC, floor plates, and staged site supervision. Partners led delivery from foundation through handover documentation.",
    coverImage: cover("hakimi-tower-01.jpg"),
    gallery: gallery("hakimi-tower", "hakimi-tower-01.jpg", 8),
    pdfRender: "/documents/hakimi-tower-dahod.pdf",
    featured: true,
    aspect: "16/9",
    gridClass: "md:col-span-2",
  },
  {
    slug: "haidery-tower",
    title: "Haidery Tower",
    category: "Commercial",
    location: "Dahod",
    year: "2024",
    client: "Haidery Developers",
    scope: "Commercial tower · RCC structure",
    description:
      "Haidery Tower is a commercial project in Dahod (2024) for Haidery Developers. Scope: commercial tower · RCC structure — pour inspections, floor construction, and partner site supervision. Weekly progress tracking kept structure and programme aligned through handover.",
    coverImage: cover("haidery-01.jpg"),
    gallery: gallery("haidery-tower", "haidery-01.jpg", 11),
    pdfRender: "/documents/haidery-tower-dahod.pdf",
    featured: true,
    aspect: "16/9",
    gridClass: "md:col-span-2",
  },
  {
    slug: "hakimi-504",
    title: "Hakimi 504",
    category: "Residential",
    location: "Dahod",
    year: "2023",
    client: "Hakimi Group",
    scope: "Residential unit · interior & structure",
    description:
      "Hakimi 504 is a residential project in Dahod (2023) for the Hakimi Group. Scope: residential unit · interior & structure — frame coordination through finish stages. Partners supervised on site so handover reflected both structural accuracy and livable interiors.",
    coverImage: cover("hakimi-504-01.jpg"),
    gallery: gallery("hakimi-504", "hakimi-504-01.jpg", 18),
    featured: false,
    aspect: "4/5",
    gridClass: "md:row-span-2",
  },
  {
    slug: "taheri-hall",
    title: "Taheri Hall",
    category: "Commercial",
    location: "Dahod",
    year: "2022",
    client: "Taheri Trust",
    scope: "Community hall · commercial fit-out",
    description:
      "Taheri Hall is a commercial project in Dahod (2022) for Taheri Trust. Scope: community hall · commercial fit-out — structural coordination, hall construction, and finishes suited to assembly use. Partners remained accountable through execution and handover.",
    coverImage: cover("taheri-hall-01.jpg"),
    gallery: gallery("taheri-hall", "taheri-hall-01.jpg", 16),
    pdfRender: "/documents/taheri-hall-residence.pdf",
    featured: true,
    aspect: "16/9",
    gridClass: "",
  },
  {
    slug: "industrial-documentation",
    title: "Industrial Documentation",
    category: "Infrastructure",
    location: "Dahod Region",
    year: "2024",
    client: "Confidential",
    scope: "Drone survey · site documentation",
    coverImage: cover("industrial-documentation-01.jpg"),
    gallery: gallery(
      "industrial-documentation",
      "industrial-documentation-01.jpg"
    ),
    featured: false,
    aspect: "16/9",
    gridClass: "md:col-span-2",
  },
  {
    slug: "mevada-residence",
    title: "Mevada Residence",
    category: "Interior",
    location: "Ahmedabad",
    year: "2024",
    client: "Mevada Family",
    scope: "Interior design & execution",
    coverImage: cover("mevada-residence-01.jpg"),
    gallery: gallery("mevada-residence", "mevada-residence-01.jpg"),
    featured: true,
    aspect: "4/5",
    gridClass: "",
  },
  {
    slug: "samdaria-residence",
    title: "Samdaria Residence",
    category: "Interior",
    location: "Ahmedabad",
    year: "2024",
    client: "Samdaria Family",
    scope: "Residential interior",
    coverImage: cover("samdaria-residence-01.jpg"),
    gallery: gallery("samdaria-residence", "samdaria-residence-01.jpg"),
    featured: false,
    aspect: "3/4",
    gridClass: "",
  },
  {
    slug: "richa-parag-home",
    title: "Richa Parag Home",
    category: "Interior",
    location: "Ahmedabad",
    year: "2023",
    client: "Richa & Parag",
    scope: "Full home interior",
    coverImage: cover("richa-parag-home-01.jpg"),
    gallery: gallery("richa-parag-home", "richa-parag-home-01.jpg"),
    featured: false,
    aspect: "1/1",
    gridClass: "",
  },
  {
    slug: "jaimins-home",
    title: "Jaimin's Home",
    category: "Interior",
    location: "Ahmedabad",
    year: "2023",
    client: "Jaimin",
    scope: "Residential interior",
    coverImage: cover("jaimins-home-01.jpg"),
    gallery: gallery("jaimins-home", "jaimins-home-01.jpg"),
    featured: false,
    aspect: "3/4",
    gridClass: "",
  },
  {
    slug: "yukti-saurabh-home",
    title: "Yukti Saurabh Home",
    category: "Interior",
    location: "Ahmedabad",
    year: "2024",
    client: "Yukti & Saurabh",
    scope: "Residential interior",
    coverImage: cover("yukti-saurabh-home-01.jpg"),
    gallery: gallery("yukti-saurabh-home", "yukti-saurabh-home-01.jpg"),
    featured: false,
    aspect: "4/5",
    gridClass: "md:row-span-2",
  },
  {
    slug: "murtaza-complex",
    title: "Murtaza Complex",
    category: "Commercial",
    location: "Ahmedabad",
    year: "2023",
    client: "Murtaza Group",
    scope: "Commercial complex interior",
    coverImage: cover("murtaza-complex-01.jpg"),
    gallery: gallery("murtaza-complex", "murtaza-complex-01.jpg"),
    featured: false,
    aspect: "16/9",
    gridClass: "",
  },
  {
    slug: "umrethwala-residence",
    title: "Umrethwala Residence",
    category: "Interior",
    location: "Ahmedabad",
    year: "2024",
    client: "Umrethwala Family",
    scope: "Residential interior",
    coverImage: cover("umrethwala-residence-01.jpg"),
    gallery: gallery("umrethwala-residence", "umrethwala-residence-01.jpg"),
    featured: false,
    aspect: "3/4",
    gridClass: "",
  },
  {
    slug: "terraza-greens",
    title: "Terraza Greens",
    category: "Interior",
    location: "Ahmedabad",
    year: "2024",
    client: "Terraza Greens",
    scope: "Landscape-linked interior",
    coverImage: cover("terraza-greens-01.jpg"),
    gallery: gallery("terraza-greens", "terraza-greens-01.jpg"),
    featured: false,
    aspect: "16/9",
    gridClass: "md:col-span-2",
  },
  {
    slug: "riviera-prestige",
    title: "Riviera Prestige",
    category: "Interior",
    location: "Ahmedabad",
    year: "2024",
    client: "Riviera Prestige",
    scope: "Premium residential interior",
    coverImage: cover("riviera-prestige-01.jpg"),
    gallery: gallery("riviera-prestige", "riviera-prestige-01.jpg"),
    featured: true,
    aspect: "4/5",
    gridClass: "",
  },
  {
    slug: "lentin",
    title: "Lentin",
    category: "Interior",
    location: "Ahmedabad",
    year: "2023",
    client: "Lentin Family",
    scope: "Residential interior",
    coverImage: cover("lentin-01.jpg"),
    gallery: gallery("lentin", "lentin-01.jpg"),
    featured: false,
    aspect: "1/1",
    gridClass: "",
  },
  {
    slug: "en-greens",
    title: "EN Greens",
    category: "Interior",
    location: "Ahmedabad",
    year: "2024",
    client: "EN Greens",
    scope: "Residential interior",
    coverImage: cover("en-greens-01.jpg"),
    gallery: gallery("en-greens", "en-greens-01.jpg"),
    featured: false,
    aspect: "16/9",
    gridClass: "",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function projectFilterCount(filter: ProjectFilter): number {
  if (filter === "All") return projects.length;
  return projects.filter((project) => project.category === filter).length;
}

export function projectFilterLabel(filter: ProjectFilter): string {
  const count = projectFilterCount(filter);
  const name = filter === "All" ? "All projects" : filter;
  return `${name} ${String(count).padStart(2, "0")}`;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? projects[index - 1]! : null,
    next: index < projects.length - 1 ? projects[index + 1]! : null,
  };
}

/** @deprecated Use slug — kept for migration */
export type ProjectItem = Project & { id: string; meta: string; image?: string };
