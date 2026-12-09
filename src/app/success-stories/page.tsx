import type { Metadata } from "next";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { getStories } from "@/lib/cms";
import { LinkButton } from "@/components/ui/Button";
import { StoryCard } from "@/components/sections/Cards";
import { ContactCta, StatsRow } from "@/components/sections/Common";
import { TestimonialMarquee } from "@/components/sections/Blocks";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Weight Loss Success Stories & Transformations",
  description:
    "Real weight loss transformations from our members: how they lost 10 to 20+ kg with home-cooked Indian food, no supplements and a dedicated coach.",
  path: "/success-stories",
  keywords: ["weight loss success stories", "weight loss transformation India", "before and after weight loss"],
});

// Stories come from the admin panel; refresh at most every 5 minutes.
export const revalidate = 300;

export default async function StoriesIndex() {
  const stories = await getStories();
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Success Stories", path: "/success-stories" }])} />

      <section aria-labelledby="stories-title" className="bg-cream pb-20 pt-14 sm:pb-24 md:pt-20">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h1 id="stories-title" className="display-xl max-w-[13ch] text-ink">
              How our members lost weight on home food
            </h1>
            <div>
              <p className="lead max-w-lg text-muted">
                No crash diets and no powders. Just dal, roti, a coach who checks in, and a plan that fits a real week.
                Every story is shared with the member&apos;s permission.
              </p>
              <p className="mt-4 max-w-lg text-sm leading-6 text-muted">
                Results vary from person to person and depend on your starting point, health and routine.
              </p>
            </div>
          </div>

          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((s) => (
              <li key={s.slug}>
                <StoryCard story={s} headingLevel="h2" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="numbers-title" className="bg-ink py-20 text-white sm:py-24">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="numbers-title" className="display-lg max-w-[13ch] text-white">
              The numbers behind the stories
            </h2>
            <div className="lg:justify-self-end">
              <p className="lead max-w-md text-leaf-200">Your story starts with a free 20-minute call. Bring your reports and your questions.</p>
              <LinkButton href="/pricing#book" variant="haldi" size="lg" className="mt-6">
                Book a free consultation
              </LinkButton>
            </div>
          </div>
          <StatsRow tone="dark" className="mt-14 border-t border-white/15 pt-10" />
        </div>
      </section>

      <TestimonialMarquee />
      <ContactCta />
    </>
  );
}
