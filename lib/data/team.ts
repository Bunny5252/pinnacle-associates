export type TeamMember = {
  id: string;
  name: string;
  role: string;
  qualification: string;
  phone: string;
  phoneHref: string;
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
    phone: "+91 95375 97171",
    phoneHref: "tel:+919537597171",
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
    phone: "+91 83200 06094",
    phoneHref: "tel:+918320006094",
    image: "/images/team/talib-jiniya.jpg",
    imagePosition: "center 18%",
    cutout: false,
    featured: true,
  },
  {
    id: "mohammad-zozwala",
    name: "Mohammad Zozwala",
    role: "Structural Engineer",
    qualification: "B.E / M.E Structures",
    phone: "+91 94093 17502",
    phoneHref: "tel:+919409317502",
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
