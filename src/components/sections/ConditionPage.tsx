import type { Metadata } from "next";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { conditions, type Condition } from "@/lib/conditions";
import { getPosts } from "@/lib/cms";
import { BulletList, ContactCta, FaqList, PageHero, StatsRow } from "@/components/sections/Common";
import { BlogCard } from "@/components/sections/Cards";
import { TestimonialMarquee } from "@/components/sections/Blocks";
import { LinkButton } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";

export function conditionMeta(slug: Condition["slug"]): Metadata {
  const c = conditions[slug];
  return pageMeta({ title: c.metaTitle, description: c.metaDescription, path: `/${c.slug}`, keywords: c.keywords });
}

/** Shared layout for the condition landing pages. */
export async function ConditionPage({ slug }: { slug: Condition["slug"] }) {
  const c = conditions[slug];
  const posts = await getPosts();
  const articles = c.articles.map((s) => posts.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const others = Object.values(conditions).filter((o) => o.slug !== slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Programs", path: "/programs" },
            { name: c.name, path: `/${c.slug}` },
          ]),
          faqLd(c.faqs),
        ]}
      />
      <PageHero
        title={c.title}
        intro={c.intro}
        image={{ src: c.image, alt: c.imageAlt }}
        actions={
          <>
            <LinkButton href="/consultation" variant="haldi" size="lg">
              Book a free consultation
            </LinkButton>
            <LinkButton href="/pricing" variant="outline" size="lg">
              See plans
            </LinkButton>
          </>
        }
      />

      <section aria-labelledby="for-you-title" className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="for-you-title" className="display-lg max-w-[12ch] text-ink">
            This plan is for you if
          </h2>
          <BulletList items={c.forYouIf} />
        </div>
      </section>

      <section aria-labelledby="approach-title" className="bg-cream py-16 sm:py-20">
        <div className="container-x">
          <h2 id="approach-title" className="display-lg max-w-[16ch] text-ink">
            How your {c.name} plan works
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {c.approach.map((a, i) => (
              <li key={a.title} className="rounded-3xl bg-white p-6 sm:p-8">
                <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-leaf-200 font-semibold text-ink">
                  {i + 1}
                </span>
                <h3 className="display-sm mt-4 text-ink">{a.title}</h3>
                <p className="mt-2 text-[16px] leading-7 text-ink-2">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="foods-title" className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="foods-title" className="display-md text-ink">
              Foods your plan leans on
            </h2>
            <BulletList items={c.foods} className="mt-6" />
          </div>
          <div>
            <h2 className="display-md text-ink">What your coach tracks with you</h2>
            <BulletList items={c.tracks} className="mt-6" />
          </div>
        </div>
      </section>

      <StatsRow className="py-12" />
      <TestimonialMarquee />

      {articles.length ? (
        <section aria-labelledby="read-title" className="py-16 sm:py-20">
          <div className="container-x">
            <h2 id="read-title" className="display-lg text-ink">
              Read more
            </h2>
            <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((p) => (
                <li key={p.slug}>
                  <BlogCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="cfaq-title" className="bg-cream py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 id="cfaq-title" className="display-lg max-w-[11ch] text-ink">
              {c.name} questions
            </h2>
            <p className="mt-4 text-[15px] leading-6 text-muted">
              Our plans support, and never replace, care from your doctor. Read our <Link href="/disclaimer" className="underline">medical disclaimer</Link>.
            </p>
          </div>
          <FaqList faqs={c.faqs} />
        </div>
      </section>

      <section aria-label="Other programs" className="py-12">
        <div className="container-x flex flex-wrap items-center gap-3">
          <span className="font-semibold text-ink">Other programs:</span>
          {others.map((o) => (
            <Link key={o.slug} href={`/${o.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[15px] font-semibold text-ink ring-1 ring-line hover:bg-leaf-100">
              {o.name}
            </Link>
          ))}
          <Link href="/weight-loss" className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[15px] font-semibold text-ink ring-1 ring-line hover:bg-leaf-100">
            Weight loss
          </Link>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
