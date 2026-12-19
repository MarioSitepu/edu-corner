import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/cekhasil"],
      },
      {
        userAgent: ["AhrefsBot", "SemrushBot", "DotBot"],
        allow: "/",
        disallow: ["/api/", "/cekhasil"],
        crawlDelay: 10,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
