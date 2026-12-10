import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { insights } from "@/content/insights";
import { publishedVentures } from "@/content/ventures";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/capabilities", priority: 0.8 },
    { path: "/ventures", priority: 0.8 },
    { path: "/method", priority: 0.7 },
    { path: "/insights", priority: 0.6 },
    { path: "/contact", priority: 0.7 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
    { path: "/cookies", priority: 0.2 },
  ];

  return [
    ...pages.map(({ path, priority }) => ({ url: `${site.url}${path}`, lastModified: now, priority })),
    ...publishedVentures.map((v) => ({ url: `${site.url}/ventures/${v.slug}`, lastModified: now, priority: 0.6 })),
    ...insights.map((a) => ({
      url: `${site.url}/insights/${a.slug}`,
      lastModified: new Date(a.updatedAt ?? a.publishedAt),
      priority: 0.5,
    })),
  ];
}
