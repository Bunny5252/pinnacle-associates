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
      "A site visit at the project location. We review scope, access, and structure constraints, then return a preliminary estimate.",
  },
  {
    id: "planning",
    number: "02",
    title: "Planning",
    description:
      "Final drawings, a material schedule, and a written timeline before breaking ground so scope and dates are agreed in writing.",
  },
  {
    id: "execution",
    number: "03",
    title: "Execution",
    description:
      "Weekly progress updates with staged quality checks at footing, slab, and finish milestones.",
  },
  {
    id: "handover",
    number: "04",
    title: "Handover",
    description:
      "Snag walkthrough, as-built notes where applicable, and handover documentation. Defects support continues for the agreed period.",
  },
];
