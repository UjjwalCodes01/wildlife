import { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sidinthewild.com";

// Expedition slugs (will come from CMS — hardcoded for now)
const EXPEDITION_SLUGS = [
  "dudhwa-winter-26",
  "pilibhit-spring-26",
  "nepal-autumn-26",
  "kishanpur-winter-26",
];

// Terai region slugs
const TERAI_SLUGS = ["dudhwa", "pilibhit", "kishanpur", "nepal-terai"];

// Book slugs
const BOOK_SLUGS = ["tarai-journal", "swamp-tigers", "beyond-borders"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static high-priority pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/the-terai`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/expeditions`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/gallery`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/books`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  // Dynamic expedition pages
  const expeditionRoutes: MetadataRoute.Sitemap = EXPEDITION_SLUGS.map((slug) => ({
    url: `${BASE_URL}/expeditions/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  // Dynamic terai area pages
  const teraiRoutes: MetadataRoute.Sitemap = TERAI_SLUGS.map((slug) => ({
    url: `${BASE_URL}/the-terai/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Dynamic book pages
  const bookRoutes: MetadataRoute.Sitemap = BOOK_SLUGS.map((slug) => ({
    url: `${BASE_URL}/books/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...expeditionRoutes, ...teraiRoutes, ...bookRoutes];
}
