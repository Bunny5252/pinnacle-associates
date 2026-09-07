export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "They treated our home like their own — handed over three weeks early, not a single crack in two monsoons.",
    name: "Rajesh & Nita Patel",
    role: "Villa Owners, Dahod",
  },
  {
    quote: "The only contractor who gave us a fixed timeline and kept it.",
    name: "Mahesh Shah",
    role: "Developer",
  },
  {
    quote:
      "Both partners on site through the whole build — that's why we came back.",
    name: "Kiran Desai",
    role: "Commercial Client",
  },
];
