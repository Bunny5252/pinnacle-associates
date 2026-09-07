export type ProcessStep = {
  id: "consultation" | "planning" | "execution" | "handover";
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    id: "consultation",
    number: "01",
    title: "Consultation",
    description:
      "Site visit at the project location. We review scope, access, soil/structure constraints, and typically return a preliminary estimate within 48 hours.",
  },
  {
    id: "planning",
    number: "02",
    title: "Planning",
    description:
      "Final drawings, material schedule, and a written timeline before breaking ground — so scope and dates are fixed, not assumed.",
  },
  {
    id: "execution",
    number: "03",
    title: "Execution",
    description:
      "Partners on site through critical RCC stages. Weekly progress updates, staged quality checks at footing, slab, and finish milestones.",
  },
  {
    id: "handover",
    number: "04",
    title: "Handover",
    description:
      "Snag walkthrough, as-built notes where applicable, and handover documentation. Post-handover support for defects within the agreed period.",
  },
];
