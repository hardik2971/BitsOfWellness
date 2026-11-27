import type { MetadataRoute } from "next";
import { posts, stories } from "@/lib/data";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: [string, number][] = [
    ["/", 1],
    ["/weight-loss", 0.9],
    ["/pricing", 0.9],
    ["/programs", 0.8],
    ["/marketplace", 0.8],
    ["/personal-training", 0.8],
    ["/fat-to-fit", 0.8],
    ["/bmi-calculator", 0.8],
    ["/experts", 0.7],
    ["/success-stories", 0.7],
    ["/blog", 0.7],
    ["/terms", 0.3],
    ["/privacy", 0.3],
  ];
  return [
    ...staticRoutes.map(([path, priority]) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority,
    })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: new Date(p.date), priority: 0.6 })),
    ...stories.map((s) => ({ url: absoluteUrl(`/success-stories/${s.slug}`), lastModified: new Date(s.date), priority: 0.6 })),
  ];
}
