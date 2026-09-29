import Link from "next/link";
import { testimonials, posts } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BlogCard, PhoneMock, TestimonialCard } from "./Cards";
import { BulletList, Ratings } from "./Common";
import { StoreBadges } from "./StoreBadges";

/** App promotion: the plan, the coach and the recipes in one place. */
export function AppPromo() {
  return (
    <section aria-labelledby="app-title" className="bg-leaf-200">
      <div className="container-x grid items-center gap-12 py-16 md:grid-cols-[1fr_1.1fr] md:py-20">
        <div className="flex justify-center gap-4">
          <PhoneMock className="-rotate-6" title="Moong dal toast" />
          <PhoneMock className="mt-16 hidden rotate-3 sm:block" title="Today's diet checklist" />
        </div>
        <div>
          <h2 id="app-title" className="display-lg max-w-[13ch] text-ink">
            Your plan, your coach and 1,000 recipes in one app
          </h2>
          <p className="lead mt-5 max-w-md text-ink-2">
            Log meals with a photo, message your coach, and swap any dish for one with the same nutrition.
          </p>
          <BulletList
            className="mt-8 grid gap-x-8 sm:grid-cols-2 sm:gap-y-3 sm:space-y-0"
            items={["Daily meal plan", "Weight and inch tracking", "1,000+ Indian recipes", "Home workout videos"]}
          />
          <StoreBadges className="mt-9" />
        </div>
      </div>
    </section>
  );
}

/** Member quotes on a slow CSS marquee (pauses on hover, off for reduced motion). */
export function TestimonialMarquee() {
  const rowA = testimonials.slice(0, 4);
  const rowB = testimonials.slice(4);
  return (
    <section aria-labelledby="trusted-title" className="overflow-hidden bg-cream py-20 sm:py-24">
      <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="trusted-title" className="display-lg max-w-[14ch] text-ink">
          2 lakh members, in their own words
        </h2>
        <Ratings />
      </div>
      {[rowA, rowB].map((row, idx) => (
        <div key={idx} className="group relative mt-10 flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <ul
            className={`flex w-max gap-5 px-2.5 motion-safe:animate-marquee group-hover:[animation-play-state:paused] ${
              idx === 1 ? "[animation-direction:reverse]" : ""
            }`}
          >
            {[...row, ...row].map((t, i) => (
              <li key={`${t.name}-${i}`} aria-hidden={i >= row.length ? true : undefined}>
                <TestimonialCard {...t} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export function BlogSection({ title = "Read before you eat", count = 3, bg = "bg-white" }: { title?: string; count?: number; bg?: string }) {
  return (
    <section aria-labelledby="blogs-title" className={`${bg} py-20 sm:py-24`}>
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="blogs-title" title={title} />
          <Link href="/blog" className="inline-flex min-h-11 shrink-0 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700">
            All articles
          </Link>
        </div>
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, count).map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
