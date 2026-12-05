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
      "Two civil founders and one structural specialist covering design coordination and site decisions.",
  },
  {
    value: 9,
    title: "Years of delivery",
    description:
      "Operating from Dahod since 2017, with work across residential and structural packages in Gujarat.",
  },
  {
    value: 6,
    title: "Service lines",
    description:
      "Residential, commercial, RCC, renovation, supervision, and turnkey management.",
  },
];
