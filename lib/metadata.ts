import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

const defaultOgImage = {
  url: "/images/hero/sky-plate.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}, civil construction and interior execution in ${siteConfig.location}`,
};

export function createPageMetadata(
  title: string,
  description?: string,
  path = ""
): Metadata {
  const resolvedDescription = description ?? siteConfig.description;
  const canonical = path ? `${siteConfig.url}${path}` : siteConfig.url;
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description: resolvedDescription,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description: resolvedDescription,
      url: canonical,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: resolvedDescription,
      images: [defaultOgImage.url],
    },
    robots: { index: true, follow: true },
  };
}
