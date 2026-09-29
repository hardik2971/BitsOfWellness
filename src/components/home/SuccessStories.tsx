import Link from "next/link";
import { stories } from "@/lib/data";
import { StoryCard } from "@/components/sections/Cards";
import { StatsRow } from "@/components/sections/Common";

/** Home: the three latest member transformations, with the numbers behind them. */
export function SuccessStories() {
  return (
    <section aria-labelledby="home-stories-title" className="bg-cream py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Success stories</p>
            <h2 id="home-stories-title" className="display-lg mt-3 max-w-[14ch] text-ink">
              Real members, real kilos, real home food
            </h2>
          </div>
          <div>
            <p className="lead max-w-lg text-ink-2">
              Every one of these members kept eating dal, roti and their family&apos;s recipes. Their coach changed the
              portions, the timing and the swaps, not the kitchen. Read how each of them got there, week by week.
            </p>
            <Link
              href="/success-stories"
              className="mt-5 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700"
            >
              See all success stories
            </Link>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {stories.slice(0, 3).map((s) => (
            <li key={s.slug}>
              <StoryCard story={s} />
            </li>
          ))}
        </ul>

        <StatsRow tone="brand" className="mt-16 border-t border-ink/15 pt-12 text-center" />
        <p className="mt-8 text-center text-sm text-muted">
          Shared with each member&apos;s permission. Results vary with your starting point, health and routine.
        </p>
      </div>
    </section>
  );
}
