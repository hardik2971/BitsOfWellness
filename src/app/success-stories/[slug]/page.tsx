import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { absoluteUrl, breadcrumbLd, pageMeta } from "@/lib/seo";
import type { Story } from "@/lib/data";
import { getStory, getStories } from "@/lib/cms";
import { ArticleLayout, type ApprovedComment } from "@/components/article/ArticleLayout";
import { adminGet } from "@/lib/admin-api";
import { StoryCard, StoryCover } from "@/components/sections/Cards";
import { ContactCta } from "@/components/sections/Common";
import { JsonLd } from "@/components/seo/JsonLd";

type Params = { params: Promise<{ slug: string }> };

// Stories published in the admin render on first visit; content and comments refresh every 5 minutes.
export const dynamicParams = true;
export const revalidate = 300;

export async function generateStaticParams() {
  return (await getStories()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const story = await getStory((await params).slug);
  if (!story) return {};
  return pageMeta({
    title: story.title,
    description: story.excerpt,
    path: `/success-stories/${story.slug}`,
    type: "article",
    publishedTime: story.date,
    authors: [story.author.name],
    keywords: ["weight loss success story", `lost ${story.lost.toLowerCase()}`, story.city],
  });
}

/** Rough reading time from the story text (200 words a minute, at least 2). */
function readingMinutes(story: Story) {
  const text = [story.excerpt, story.quote ?? "", ...story.sections.flatMap((s) => [s.heading, ...s.body, ...(s.list ?? [])])].join(" ");
  return Math.max(2, Math.ceil(text.split(/\s+/).length / 200));
}

function MoreStories({ current, stories }: { current: string; stories: Story[] }) {
  const others = stories.filter((s) => s.slug !== current).slice(0, 3);
  return (
    <section aria-labelledby="more-stories-title" className="bg-cream py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="more-stories-title" className="display-lg max-w-[12ch] text-ink">
            More member stories
          </h2>
          <Link
            href="/success-stories"
            className="inline-flex min-h-11 shrink-0 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700"
          >
            All success stories
          </Link>
        </div>
        <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((s) => (
            <li key={s.slug}>
              <StoryCard story={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default async function StoryPage({ params }: Params) {
  const story = await getStory((await params).slug);
  if (!story) notFound();
  const thread = `story-${story.slug}`;
  const comments = (await adminGet<ApprovedComment[]>(`/comments?slug=${thread}`)) ?? [];

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.excerpt,
    datePublished: story.date,
    author: { "@type": "Person", name: story.author.name },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl(site.logo) } },
    mainEntityOfPage: absoluteUrl(`/success-stories/${story.slug}`),
    image: absoluteUrl("/og-image.png"),
  };

  return (
    <>
      <JsonLd
        data={[
          ld,
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Success Stories", path: "/success-stories" },
            { name: story.title, path: `/success-stories/${story.slug}` },
          ]),
        ]}
      />
      <ArticleLayout
        backHref="/success-stories"
        backLabel="All success stories"
        title={story.title}
        date={story.date}
        tags={["Success story", `${story.lost.replace("Kg", "kg")} in ${story.days} days`, story.city]}
        cover={<StoryCover story={story} className="aspect-[4/3] sm:aspect-[16/8]" />}
        author={story.author}
        reviewer={story.reviewer}
        readMins={readingMinutes(story)}
        intro={[story.excerpt]}
        sections={story.sections}
        quote={story.quote}
        discussion={{ slug: thread, comments }}
      />
      <MoreStories current={story.slug} stories={await getStories()} />
      <ContactCta />
    </>
  );
}
