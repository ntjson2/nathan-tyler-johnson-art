import type { MetadataRoute } from "next";
import { getArtworks, getCollections } from "@/lib/content";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [artworks, collections] = await Promise.all([
    getArtworks(),
    getCollections(),
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/work`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/collections`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/on-chain`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/commissions`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];

  return [
    ...staticRoutes,
    ...artworks.map((artwork) => ({
      url: `${site.url}/work/${artwork.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: artwork.featured ? 0.9 : 0.7,
    })),
    ...collections.map((collection) => ({
      url: `${site.url}/collections/${collection.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
