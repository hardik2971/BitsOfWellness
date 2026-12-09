import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { formatDate, type Post } from "@/lib/data";
import { getPosts } from "@/lib/cms";
import { slugify } from "@/components/article/ArticleLayout";
import { BlogCard, PostCover } from "@/components/sections/Cards";
import { ContactCta, ReadMore } from "@/components/sections/Common";
import { Avatar } from "@/components/ui/Photo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Health, Nutrition & Weight Loss Blog",
  description:
    "Expert-written articles on weight loss, Indian diet plans, PCOS, diabetes, thyroid, healthy recipes and lifestyle, reviewed by certified nutritionists.",
  path: "/blog",
  keywords: ["weight loss blog", "Indian nutrition blog", "healthy recipes", "PCOS diet articles"],
});

function topics(list: Post[]) {
  const map = new Map<string, Post[]>();
  for (const p of list) map.set(p.category, [...(map.get(p.category) ?? []), p]);
  return [...map.entries()].map(([name, items]) => ({ name, id: `topic-${slugify(name)}`, items }));
}

// Posts come from the admin panel; refresh at most every 5 minutes.
export const revalidate = 300;

export default async function BlogIndex() {
  const posts = await getPosts();
  const [feature, ...rest] = posts;
  const groups = topics(posts);

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />

      <section aria-labelledby="blog-title" className="bg-cream pb-20 pt-14 sm:pb-24 md:pt-20">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h1 id="blog-title" className="display-xl max-w-[13ch] text-ink">
              Food notes from our nutrition coaches
            </h1>
            <p className="lead max-w-lg text-muted">
              Practical, science-backed guides on Indian food, weight loss, PCOS, diabetes and thyroid. Every article is
              written or reviewed by a certified nutritionist.
            </p>
          </div>

          <nav aria-label="Topics" className="mt-10">
            <ul className="flex flex-wrap gap-2">
              {groups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-ink/15 bg-white px-4 text-[15px] font-medium text-ink hover:border-ink hover:bg-leaf-100"
                  >
                    {g.name}
                    <span className="ml-2 text-sm text-muted">
                      {g.items.length}
                      <span className="sr-only"> {g.items.length === 1 ? "article" : "articles"}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="mt-12 grid items-center gap-8 lg:mt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            <Link href={`/blog/${feature.slug}`} tabIndex={-1} aria-hidden="true" className="block">
              <PostCover
                post={feature}
                className="aspect-[16/10] rounded-[var(--radius-photo)]"
                sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 92vw"
                priority
              />
            </Link>
            <div>
              <p className="text-[15px] text-muted">
                Latest article, <time dateTime={feature.date}>{formatDate(feature.date)}</time>, {feature.readMins} min read
              </p>
              <h2 className="display-md mt-3 text-ink">
                <Link href={`/blog/${feature.slug}`} className="hover:text-brand-700">
                  {feature.title}
                </Link>
              </h2>
              <p className="lead mt-4 text-ink-2">{feature.excerpt}</p>
              <p className="mt-6 flex items-center gap-3 text-[15px]">
                <Avatar name={feature.author.name} className="size-10 text-sm" />
                <span>
                  <span className="block font-semibold text-ink">{feature.author.name}</span>
                  <span className="block text-sm text-muted">{feature.author.role}</span>
                </span>
              </p>
              <div className="mt-6">
                <ReadMore href={`/blog/${feature.slug}`} label={feature.title} text="Read the article" />
              </div>
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="latest-title" className="py-20 sm:py-24">
        <div className="container-x">
          <h2 id="latest-title" className="display-lg max-w-[14ch] text-ink">
            More from the journal
          </h2>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="topics-title" className="bg-leaf-200 py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
          <h2 id="topics-title" className="display-lg max-w-[10ch] text-ink">
            Browse by topic
          </h2>
          <div className="grid gap-x-10 sm:grid-cols-2">
            {groups.map((g) => (
              <div key={g.id} className="border-t-2 border-ink pb-8 pt-5">
                <h3 id={g.id} className="display-sm scroll-mt-28 text-ink">
                  {g.name}
                </h3>
                <ul className="mt-3 divide-y divide-ink/10">
                  {g.items.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="flex min-h-12 items-center py-2 text-[16px] font-medium leading-6 text-ink-2 hover:text-ink hover:underline hover:underline-offset-4">
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
