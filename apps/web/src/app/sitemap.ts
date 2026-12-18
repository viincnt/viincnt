import type { MetadataRoute } from "next";
import { defaultLocale, htmlLang, locales } from "@/i18n-config";

const base = "https://viincnt.com";
// Bump when page content actually changes; `new Date()` would re-stamp every URL on each build.
const lastModified = new Date("2026-11-30");

export default function sitemap(): MetadataRoute.Sitemap {
  const homePages = locales.map((locale) => ({
    url: `${base}/${locale}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: locale === "en" ? 1 : 0.8,
    alternates: {
      languages: {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], `${base}/${l}`])),
        "x-default": `${base}/${defaultLocale}`,
      },
    },
  }));

  const projectPages = locales.map((locale) => ({
    url: `${base}/${locale}/projects`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: {
      languages: {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], `${base}/${l}/projects`])),
        "x-default": `${base}/${defaultLocale}/projects`,
      },
    },
  }));

  // /terms and /privacy are `noindex`, so they stay out of the sitemap.
  return [...homePages, ...projectPages];
}
