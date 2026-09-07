export const siteConfig = {
  name: "Pinnacle Associates",
  tagline: "Civil Engineering Contractors",
  location: "Dahod, Gujarat",
  description:
    "Partner-led civil engineering and construction across Gujarat — residential, commercial, and RCC from foundation to handover. Head office in Dahod.",
  url: "https://pinnacleassociates.in",
  phone: "+91 95375 97171",
  phoneHref: "tel:+919537597171",
  phoneSecondary: "+91 83200 06094",
  phoneSecondaryHref: "tel:+918320006094",
  email: "build@pinnacleassociates.in",
  address: "Yusuf Corner, Godi Road, Dahod",
  addressLines: ["Yusuf Corner", "Godi Road", "Dahod, Gujarat"],
  coordinates: {
    lat: 22.8382,
    lng: 74.2597,
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=Yusuf+Corner,+Godi+Road,+Dahod,+Gujarat&output=embed",
  founded: 2017,
  /** Real profile URLs only — empty until client provides them. */
  social: {
    instagram: "",
    linkedin: "",
    google: "",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const footerNavItems: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export function getActiveSocialLinks(): { label: string; href: string }[] {
  const entries: { label: string; href: string; url: string }[] = [
    { label: "Instagram", href: siteConfig.social.instagram, url: siteConfig.social.instagram },
    { label: "LinkedIn", href: siteConfig.social.linkedin, url: siteConfig.social.linkedin },
    { label: "Google", href: siteConfig.social.google, url: siteConfig.social.google },
  ];
  return entries
    .filter((item) => item.url.length > 0)
    .map(({ label, href }) => ({ label, href }));
}
