export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "They treated our home like their own. Handed over three weeks early, and not a single crack in two monsoons.",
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
      "We came back because the same people stayed on our site through the whole build.",
    name: "Kiran Desai",
    role: "Commercial Client",
  },
];
