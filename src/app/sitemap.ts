import type { MetadataRoute } from "next";
import { ARTICLES } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://cicurugmengaji.id";

  const lastModified = new Date("2026-12-20");

  const staticRoutes = ["", "/artikel", "/kajian", "/wakaf", "/tentang"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const articleRoutes = ARTICLES.map((article) => ({
    url: `${baseUrl}/artikel/${article.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...articleRoutes];
}
