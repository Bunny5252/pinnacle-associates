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
      "A site visit to understand the brief, access, and structure. Then a preliminary estimate you can plan around.",
  },
  {
    id: "planning",
    number: "02",
    title: "Planning",
    description:
      "Drawings, materials, and a written timeline agreed before ground is broken.",
  },
  {
    id: "execution",
    number: "03",
    title: "Execution",
    description:
      "Civil work and interiors move against milestones, with updates and checks at each key stage.",
  },
  {
    id: "handover",
    number: "04",
    title: "Handover",
    description:
      "Snag walkthrough, handover notes, and support for the agreed defects period.",
  },
];
