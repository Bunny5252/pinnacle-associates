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
      "Homes and villas from excavation through RCC, MEP coordination, finishes, and a clean snag close-out.",
    indent: false,
  },
  {
    id: "commercial",
    number: "S/02",
    title: "Commercial Construction",
    description:
      "Shops, halls, and multi-storey buildings with coordinated frames, floor plates, and a fixed site programme.",
    indent: true,
  },
  {
    id: "structural",
    number: "S/03",
    title: "Structural and RCC Work",
    description:
      "Footings, columns, slabs, and retaining work, checked at each critical pour.",
    indent: true,
  },
  {
    id: "renovation",
    number: "S/04",
    title: "Renovation and Interior Retrofit",
    description:
      "Strengthening, layout changes, and interior upgrades assessed on site before pricing.",
    indent: false,
  },
  {
    id: "supervision",
    number: "S/05",
    title: "Site Supervision",
    description:
      "Daily presence, labour and material coordination, and checks against drawings.",
    indent: true,
  },
  {
    id: "turnkey",
    number: "S/06",
    title: "Turnkey Handover",
    description:
      "Planning, procurement, construction, and interiors under one coordinated team.",
    indent: true,
  },
];
