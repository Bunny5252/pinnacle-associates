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
      "Homes and villas delivered from excavation through structural and RCC work, MEP coordination, interior finishes, and final checks.",
    indent: false,
  },
  {
    id: "commercial",
    number: "S/02",
    title: "Commercial Construction",
    description:
      "Shops, halls, and multi-storey buildings with coordinated structural frames, floor plates, finishes, and site delivery.",
    indent: true,
  },
  {
    id: "structural",
    number: "S/03",
    title: "Structural and RCC Work",
    description:
      "Footings, columns, slabs, and retaining work, planned and checked at each critical stage.",
    indent: true,
  },
  {
    id: "renovation",
    number: "S/04",
    title: "Renovation and Interior Retrofit",
    description:
      "Structural strengthening, layout changes, and interior upgrades for existing buildings, assessed on site before pricing.",
    indent: false,
  },
  {
    id: "supervision",
    number: "S/05",
    title: "Site Supervision",
    description:
      "Site presence, labour and material coordination, and quality checks aligned with drawings and agreed milestones.",
    indent: true,
  },
  {
    id: "turnkey",
    number: "S/06",
    title: "Turnkey Handover",
    description:
      "Planning, procurement, civil construction, interior execution, and turnkey handover through one coordinated team.",
    indent: true,
  },
];
