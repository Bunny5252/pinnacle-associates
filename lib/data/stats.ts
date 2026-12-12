export type StatItem = {
  value: number;
  suffix?: string;
  title: string;
  description: string;
};

export const stats: StatItem[] = [
  {
    value: 3,
    title: "Engineers on the roster",
    description:
      "Two civil founders and one structural specialist at the table for drawings and site calls.",
  },
  {
    value: 9,
    title: "Years on the ground",
    description:
      "Local sites since 2017 — homes, towers, and interior packages delivered end to end.",
  },
  {
    value: 6,
    title: "Service lines",
    description:
      "Residential, commercial, RCC, renovation, supervision, and turnkey handover.",
  },
];
