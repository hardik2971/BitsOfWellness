import type { MetadataRoute } from "next";
import { getExperts, getPosts, getStories } from "@/lib/cms";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [posts, stories, experts] = await Promise.all([getPosts(), getStories(), getExperts()]);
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
    ["/pcos", 0.8],
    ["/diabetes", 0.8],
    ["/thyroid", 0.8],
    ["/gut-health", 0.8],
    ["/consultation", 0.8],
    ["/faq", 0.6],
    ["/about", 0.6],
    ["/contact", 0.6],
    ["/join-as-coach", 0.4],
    ["/disclaimer", 0.3],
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
    ...experts.filter((e) => e.slug).map((e) => ({ url: absoluteUrl(`/experts/${e.slug}`), lastModified: now, priority: 0.5 })),
  ];
}
