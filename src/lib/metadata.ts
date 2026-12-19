import type { Metadata } from "next";

export const siteConfig = {
  name: "Boyo Apps",
  description:
    "Boyo Apps builds custom mobile apps, web applications and business software. Explore our products and turn your business idea into reliable software.",
  url: "https://boyoapps.web.app",
  ogImage: "/og-image.jpg",
  email: "boyoapps@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/steeve-st-fleur/",
    github: "https://github.com/stfleurs",
  },
};

const locales = ["en", "fr"];

export function buildAlternates(path: string, locale: string) {
  const baseUrl = siteConfig.url;
  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[l] = `${baseUrl}/${l}${path}`;
  }
  languages["x-default"] = `${baseUrl}/en${path}`;
  return {
    alternates: {
      canonical: `${baseUrl}/${locale}${path}`,
      languages,
    },
  };
}

export function buildPageMetadata(
  path: string,
  locale: string,
  title: string,
  description: string,
): Metadata {
  const alternateLocale = locale === "fr" ? "en_US" : "fr_FR";
  const alternates = buildAlternates(path, locale).alternates;
  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: siteConfig.name,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale,
      type: "website",
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.ogImage],
    },
  };
}
