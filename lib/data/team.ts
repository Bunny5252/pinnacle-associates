export type TeamMember = {
  id: string;
  name: string;
  role: string;
  qualification: string;
  image?: string;
  imagePosition?: string;
  /** Transparent PNG cutout — contain + charcoal stage */
  cutout?: boolean;
  featured: boolean;
};

export const partners: TeamMember[] = [
  {
    id: "hussain-kaydawala",
    name: "Hussain Kaydawala",
    role: "Civil Engineer",
    qualification: "B.Tech Civil Engineering",
    image: "/images/team/hussain-kaydawala.jpg",
    imagePosition: "center 20%",
    cutout: false,
    featured: true,
  },
  {
    id: "talib-jiniya",
    name: "Talib Jiniya",
    role: "Civil Engineer",
    qualification: "B.Tech Civil Engineering",
    image: "/images/team/talib-jiniya.jpg",
    imagePosition: "center 18%",
    cutout: false,
    featured: true,
  },
  {
    id: "mohammad-zozwala",
    name: "Mohammad Zozwala",
    role: "Structural Engineer",
    qualification: "B.E. and M.E. in Structural Engineering",
    image: "/images/team/mohammad-zozwala.jpg",
    imagePosition: "center 18%",
    cutout: false,
    featured: true,
  },
];

export const activePartners = partners.filter((partner) => Boolean(partner.name));

export const featuredPartners = partners.filter(
  (partner) => partner.featured && Boolean(partner.name)
);
