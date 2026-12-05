export type ServiceItem = {
  id: string;
  number: string;
  title: string;
  description: string;
  indent?: boolean;
};

export const services: ServiceItem[] = [
  {
    id: "residential",
    number: "S/01",
    title: "Residential Construction",
    description:
      "Ground-up homes and villas covering excavation, RCC frame, MEP coordination, finishes, and a documented snag close-out.",
    indent: false,
  },
  {
    id: "commercial",
    number: "S/02",
    title: "Commercial Projects",
    description:
      "Shops, halls, and multi-storey commercial buildings with structural frames, floor plates, and a fixed site programme.",
    indent: true,
  },
  {
    id: "structural",
    number: "S/03",
    title: "Structural & RCC Work",
    description:
      "Footings, columns, slabs, and retaining work with staged inspection at each pour.",
    indent: true,
  },
  {
    id: "renovation",
    number: "S/04",
    title: "Renovation & Retrofit",
    description:
      "Structural strengthening, layout changes, and upgrades to existing buildings, assessed on site before pricing.",
    indent: false,
  },
  {
    id: "supervision",
    number: "S/05",
    title: "Site Supervision",
    description:
      "Daily site presence, labour and material coordination, and quality checks aligned to drawings and milestones.",
    indent: true,
  },
  {
    id: "turnkey",
    number: "S/06",
    title: "Turnkey Management",
    description:
      "Planning, procurement, and execution under one team from the first site visit to keys.",
    indent: true,
  },
];
