import type { MetadataRoute } from "next";
import { PROFESSIONS } from "@/lib/professions";
import { SITE_URL } from "@/lib/site";

// Perbarui tanggal ini hanya saat ada perubahan konten substantif.
const LAST_CONTENT_UPDATE = new Date("2026-12-18T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/kuis`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/profesi`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/tentang`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/kebijakan-privasi`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const professionPages: MetadataRoute.Sitemap = PROFESSIONS.map((prof) => ({
    url: `${SITE_URL}/profesi/${prof.slug}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...professionPages];
}
