import "server-only";

import { cache } from "react";
import { adminGet } from "@/lib/admin-api";
import * as builtIn from "@/lib/data";
import type { Expert, Faq, Post, Story } from "@/lib/data";

/**
 * Website content managed in the admin panel (Website → Blog Posts, FAQs, Dietitians,
 * Transformations), read from its /api/v1/website endpoint and cached for 5 minutes.
 * When the admin isn't configured or can't be reached, the built-in copy in data.ts is used,
 * so the site never renders empty.
 */

type Section = Post["sections"][number];

export type ShopPlan = {
  id: number;
  name: string;
  durationLabel: string;
  price: number;
  mrp: number;
  recommended: boolean;
  features: string[];
};

type CmsPayload = {
  plans?: ShopPlan[];
  posts: {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    image: string;
    authorName: string;
    authorRole: string;
    reviewerName: string;
    reviewerRole: string;
    readMins: number;
    views: number;
    content: string;
    publishedAt: string;
  }[];
  faqs: { q: string; a: string; category: string }[];
  coaches: {
    slug: string | null;
    name: string;
    title: string;
    category: string;
    credentials: string;
    years: number;
    bio: string;
    image: string;
  }[];
  stories: {
    slug: string;
    name: string;
    city: string;
    lostKg: number;
    months: number;
    title: string;
    excerpt: string;
    quote: string;
    content: string;
    beforeImage: string;
    afterImage: string;
    publishedAt: string;
  }[];
};

/** "## Heading" starts a section, "- item" lines are bullets, blank lines separate paragraphs. */
export function parseArticle(text: string): Section[] {
  const sections: Section[] = [];
  let current: Section | null = null;
  const ensure = () => (current ??= (sections.push({ heading: "", body: [] }), sections[sections.length - 1]));
  for (const block of text.replace(/\r\n/g, "\n").split(/\n\s*\n/)) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    if (lines[0].startsWith("## ")) {
      current = { heading: lines[0].slice(3).trim(), body: [] };
      sections.push(current);
      lines.shift();
      if (!lines.length) continue;
    }
    const s = ensure();
    if (lines.every((l) => l.startsWith("- "))) {
      s.list = [...(s.list ?? []), ...lines.map((l) => l.slice(2).trim())];
    } else {
      s.body.push(lines.join(" "));
    }
  }
  return sections;
}

const tones = ["peach", "mint", "sand", "rose"] as const;
const expertTones = ["mint", "peach", "sand", "rose", "dusk"] as const;
const day = (iso: string) => new Date(iso).toISOString().slice(0, 10);

const load = cache(async () => adminGet<CmsPayload>("/website"));

export async function getPosts(): Promise<Post[]> {
  const data = await load();
  if (!data?.posts?.length) return builtIn.posts;
  return data.posts.map((p, i) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: day(p.publishedAt),
    readMins: p.readMins,
    views: p.views,
    author: { name: p.authorName || "Bites Of Wellness", role: p.authorRole || "Health & Wellness" },
    reviewer: p.reviewerName ? { name: p.reviewerName, role: p.reviewerRole } : undefined,
    tone: tones[i % tones.length],
    image: p.image || "/images/blog-summer-diet.webp",
    sections: parseArticle(p.content),
  }));
}

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug);
}

export async function getStories(): Promise<Story[]> {
  const data = await load();
  if (!data?.stories?.length) return builtIn.stories;
  return data.stories.map((s) => ({
    slug: s.slug,
    name: s.name,
    city: s.city,
    lost: `${s.lostKg} Kg`,
    days: s.months * 30,
    title: s.title,
    excerpt: s.excerpt,
    date: day(s.publishedAt),
    author: { name: "Bites Of Wellness", role: "Member stories" },
    sections: parseArticle(s.content),
    quote: s.quote || undefined,
    beforePhoto: s.beforeImage || undefined,
    afterPhoto: s.afterImage || undefined,
  }));
}

export async function getStory(slug: string) {
  return (await getStories()).find((s) => s.slug === slug);
}

export type Coach = Expert;

export async function getExperts(): Promise<Coach[]> {
  const data = await load();
  if (!data?.coaches?.length) return builtIn.experts;
  return data.coaches.map((c, i) => ({
    name: c.name,
    role: c.title,
    creds: c.credentials || undefined,
    tone: expertTones[i % expertTones.length],
    slug: c.slug ?? undefined,
    image: c.image || undefined,
    bio: c.bio,
    years: c.years,
    category: c.category,
  }));
}

export async function getExpert(slug: string) {
  return (await getExperts()).find((e) => e.slug === slug);
}

/** FAQs for one place on the site: "General" (Home + FAQ page), "Pricing", "App" or "Orders". */
export async function getFaqs(category?: string): Promise<Faq[]> {
  const data = await load();
  if (!data?.faqs?.length) {
    if (category === "Pricing") return builtIn.pricingFaqs;
    if (!category || category === "General") return builtIn.generalFaqs;
    return [];
  }
  return data.faqs.filter((f) => !category || f.category === category).map((f) => ({ q: f.q, a: f.a }));
}

/** All FAQs grouped for the FAQ page, in admin order. */
export async function getFaqGroups(): Promise<{ category: string; faqs: Faq[] }[]> {
  const data = await load();
  if (!data?.faqs?.length) {
    return [
      { category: "General", faqs: builtIn.generalFaqs },
      { category: "Pricing", faqs: builtIn.pricingFaqs },
    ];
  }
  const groups = new Map<string, Faq[]>();
  for (const f of data.faqs) groups.set(f.category, [...(groups.get(f.category) ?? []), { q: f.q, a: f.a }]);
  return [...groups.entries()].map(([category, faqs]) => ({ category, faqs }));
}

/** Plans with prices that can be bought online (empty when the admin can't be reached). */
export async function getShopPlans(): Promise<ShopPlan[]> {
  return (await load())?.plans ?? [];
}

export async function getShopPlan(id: number): Promise<ShopPlan | undefined> {
  const plan = (await getShopPlans()).find((p) => p.id === id);
  if (plan) return plan;
  // Not in the 5-minute cached copy (e.g. a plan added just now): ask the admin directly.
  const fresh = await adminGet<CmsPayload>("/website", 0);
  return fresh?.plans?.find((p) => p.id === id);
}
