import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services/", priority: 0.95, changeFrequency: "monthly" as const },
    { path: "/signature-studio/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/graphology/", priority: 0.88, changeFrequency: "monthly" as const },
    { path: "/books/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/press-releases/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/testimonials/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/gallery/", priority: 0.75, changeFrequency: "monthly" as const },
  ];

  const lastModified = new Date("2026-11-27");

  return routes.map((route) => ({
    url: `${SITE_CONFIG.domain}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
