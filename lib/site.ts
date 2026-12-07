export const siteConfig = {
  name: "Pinnacle Associates",
  tagline: "Civil construction and interior execution",
  location: "Dahod, Gujarat",
  description:
    "Pinnacle Associates is a civil construction and interior execution firm based in Dahod. Since 2017, we have helped residential and commercial clients take their projects from an initial idea to a finished space.",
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
  /** Real profile URLs only — leave empty until the client has a live page. */
  social: {
    instagram: "https://www.instagram.com/_pinnacleassociates_/",
    /** Paste company LinkedIn URL when the page is live. */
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

export type SocialLink = {
  id: "instagram" | "linkedin" | "google";
  label: string;
  href: string;
};

export function getActiveSocialLinks(): SocialLink[] {
  return getFooterSocialLinks().filter((item) => item.href.length > 0);
}

/** Instagram + LinkedIn always shown in footer; link when URL is set. */
export function getFooterSocialLinks(): SocialLink[] {
  return [
    {
      id: "instagram",
      label: "Instagram",
      href: siteConfig.social.instagram,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: siteConfig.social.linkedin,
    },
    ...(siteConfig.social.google
      ? [
          {
            id: "google" as const,
            label: "Google",
            href: siteConfig.social.google,
          },
        ]
      : []),
  ];
}
