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
      "We visit the project location to review the brief, access, existing conditions, and structural requirements before preparing a preliminary estimate.",
  },
  {
    id: "planning",
    number: "02",
    title: "Planning",
    description:
      "We align drawings, material selections, interior requirements, and a written timeline so the scope and dates are clear before work begins.",
  },
  {
    id: "execution",
    number: "03",
    title: "Execution",
    description:
      "Civil construction and interior execution move against agreed milestones, with progress updates and quality checks at each key stage.",
  },
  {
    id: "handover",
    number: "04",
    title: "Handover",
    description:
      "We complete a snag walkthrough, record relevant handover details, and close the project with the agreed documentation and support period.",
  },
];
