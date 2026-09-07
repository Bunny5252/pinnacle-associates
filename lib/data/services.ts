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
      "Ground-up homes and villas — excavation, RCC frame, MEP coordination, finishes, and documented handover.",
    indent: false,
  },
  {
    id: "commercial",
    number: "S/02",
    title: "Commercial Projects",
    description:
      "Shops, halls, and multi-storey commercial buildings — structural frame, floor plates, and delivery to a fixed site programme.",
    indent: true,
  },
  {
    id: "structural",
    number: "S/03",
    title: "Structural & RCC Work",
    description:
      "Footings, columns, slabs, and retaining work with staged inspection at each pour — supervised by the partners, not outsourced.",
    indent: true,
  },
  {
    id: "renovation",
    number: "S/04",
    title: "Renovation & Retrofit",
    description:
      "Structural strengthening, layout changes, and upgrades to existing buildings — assessed on site before work is priced.",
    indent: false,
  },
  {
    id: "supervision",
    number: "S/05",
    title: "Site Supervision",
    description:
      "Daily site presence, labour and material coordination, and quality checks aligned to drawings and agreed milestones.",
    indent: true,
  },
  {
    id: "turnkey",
    number: "S/06",
    title: "Turnkey Management",
    description:
      "Single point of accountability from planning and procurement through execution — one team from first site visit to keys.",
    indent: true,
  },
];
