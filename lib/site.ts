export const siteConfig = {
  name: "Pinnacle Associates",
  tagline: "Civil Engineering Contractors",
  location: "Dahod, Gujarat",
  description:
    "Civil engineering and construction in Gujarat from Pinnacle Associates. Residential and commercial builds, structural RCC, and supervised delivery. Head office in Dahod since 2017.",
  url: "https://pinnacleassociates.in",
  email: "Cityinfra03@gmail.com",
  whatsapp: {
    display: "+91 832 000 6094",
    e164: "918320006094",
  },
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

export function getWhatsAppHref(prefill?: string): string {
  const base = `https://wa.me/${siteConfig.whatsapp.e164}`;
  if (!prefill) return base;
  return `${base}?text=${encodeURIComponent(prefill)}`;
}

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
