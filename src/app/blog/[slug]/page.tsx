import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { absoluteUrl, breadcrumbLd, pageMeta } from "@/lib/seo";
import type { Post } from "@/lib/data";
import { getPost, getPosts } from "@/lib/cms";
import { ArticleLayout, type ApprovedComment } from "@/components/article/ArticleLayout";
import { adminGet } from "@/lib/admin-api";
import { BlogCard, PostCover } from "@/components/sections/Cards";
import { ContactCta } from "@/components/sections/Common";
import { JsonLd } from "@/components/seo/JsonLd";

type Params = { params: Promise<{ slug: string }> };

// New posts published in the admin render on first visit; content and comments refresh every 5 minutes.
export const dynamicParams = true;
export const revalidate = 300;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.date,
    authors: [post.author.name],
    keywords: [post.category, "weight loss", "healthy eating"],
  });
}

/** Same-topic articles first, then the newest of the rest. Never the current post. */
function related(posts: Post[], post: Post, count = 3) {
  const others = posts.filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, count);
}

function KeepReading({ post, posts }: { post: Post; posts: Post[] }) {
  return (
    <section aria-labelledby="keep-reading-title" className="bg-cream py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="keep-reading-title" className="display-lg max-w-[12ch] text-ink">
            Keep reading
          </h2>
          <Link href="/blog" className="inline-flex min-h-11 shrink-0 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700">
            All articles
          </Link>
        </div>
        <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {related(posts, post).map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default async function BlogPost({ params }: Params) {
  const posts = await getPosts();
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const comments = (await adminGet<ApprovedComment[]>(`/comments?slug=${post.slug}`)) ?? [];

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author.name },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl(site.logo) } },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    image: absoluteUrl(post.image),
    articleSection: post.category,
  };

  return (
    <>
      <JsonLd
        data={[
          articleLd,
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <ArticleLayout
        backHref="/blog"
        backLabel="All articles"
        title={post.title}
        date={post.date}
        tags={[post.category, post.reviewer ? "Expert reviewed" : "Fact checked"]}
        cover={<PostCover post={post} className="aspect-[16/8]" sizes="(min-width: 1280px) 1200px, 100vw" priority />}
        author={post.author}
        reviewer={post.reviewer}
        readMins={post.readMins}
        intro={[post.excerpt]}
        sections={post.sections}
        discussion={{ slug: post.slug, comments }}
      />
      <KeepReading post={post} posts={posts} />
      <ContactCta />
    </>
  );
}
