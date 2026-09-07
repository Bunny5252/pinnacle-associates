export type StatItem = {
  value: number;
  suffix?: string;
  title: string;
  description: string;
};

export const stats: StatItem[] = [
  {
    value: 2,
    title: "Partner engineers",
    description:
      "On site for critical stages — not handed off to a remote site office.",
  },
  {
    value: 9,
    title: "Years of delivery",
    description:
      "Residential, commercial, and structural RCC work across Gujarat.",
  },
  {
    value: 6,
    title: "Service lines",
    description:
      "From residential and commercial builds to RCC, renovation, supervision, and turnkey.",
  },
];
