import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { experts, plans, stories } from "@/lib/data";
import { LinkButton } from "@/components/ui/Button";
import { Check, Cross } from "@/components/ui/Icons";
import { ContactCta, PageHero, PlanCards, StatsRow } from "@/components/sections/Common";
import { StoryCard } from "@/components/sections/Cards";
import { ExpertsTabs } from "@/components/sections/ExpertsTabs";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Weight Loss Diet Plan with Home-Cooked Indian Food",
  description:
    "Lose weight on the food your family already cooks. A personalised Indian diet plan with cheat meals planned in, a certified coach and no calorie counting. Book a free consultation.",
  path: "/weight-loss",
  keywords: ["weight loss diet plan", "ghar ka khana diet", "cheat meal diet", "Indian weight loss program"],
});

const reasons = [
  {
    title: "You already know how to cook it",
    body: "Your plan is built from the dal, sabzi and roti on your table. Nothing to shop for specially, nothing your family has to eat separately.",
  },
  {
    title: "Cheat meals are planned, not a slip",
    body: "A birthday, a Sunday biryani or a pizza night goes into the week in advance. Your coach balances the meals around it, so one treat never turns into a lost week.",
  },
  {
    title: "Portions change, recipes don't",
    body: "You learn how much of each dish goes on your plate and how to build it: half sabzi, a quarter protein, a quarter grains. That habit stays long after the plan ends.",
  },
];

const adapts = [
  {
    name: "Weight loss",
    change: "Portion sizes, protein at every meal and a weekly cheat meal, aiming for a steady 2–4 kg a month.",
    href: "/programs#weight-management",
    link: "See the weight management program",
  },
  {
    name: "PCOS and PCOD",
    change: "Carbs paired with protein and fibre, seed cycling and daily movement to support your gynaecologist's treatment.",
    href: "/programs#pcos",
    link: "See the PCOS and PCOD plan",
  },
  {
    name: "Diabetes",
    change: "Low-glycemic Indian plates and meal timing that work alongside your medication, reviewed against your sugar readings.",
    href: "/programs#diabetes",
    link: "See the diabetes plan",
  },
  {
    name: "Thyroid",
    change: "Enough iodine, selenium and protein, with breakfast planned around the time you take your tablet.",
    href: "/programs#thyroid",
    link: "See the thyroid plan",
  },
];

const included = [
  "A certified coach who knows your routine",
  "A weekly plan built on home-cooked Indian food",
  "Cheat meals planned into your week",
  "Daily check-ins and meal logging on the app",
  "Plan changes every week based on your progress",
];

const notIncluded = [
  "Calorie counting or weighing every roti",
  "A gym membership",
  "Compulsory shakes, powders or supplements",
  "Separate meals cooked just for you",
];

export default function WeightLossPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Weight Loss", path: "/weight-loss" }])} />

      <PageHero
        tone="forest"
        title="Lose weight without giving up the food you love"
        intro="Your coach plans your week around home-cooked Indian meals and puts the cheat meals in on purpose. You eat with your family, and the kilos come off steadily."
        image={{ src: "/images/weight-loss-hero.webp", alt: "Woman laughing while eating a slice of homemade vegetable pizza" }}
        actions={
          <>
            <LinkButton href="/pricing#book" variant="haldi" size="lg">
              Book a free consultation
            </LinkButton>
            <LinkButton
              href="/bmi-calculator"
              variant="light"
              size="lg"
              className="!bg-transparent !text-white ring-2 ring-white/40 hover:!bg-white/10"
            >
              Check your BMI
            </LinkButton>
          </>
        }
      />

      {/* Why home food works */}
      <section aria-labelledby="why-title" className="py-20 sm:py-28">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-photo)] sm:aspect-[4/3] lg:sticky lg:top-28 lg:aspect-[4/5]">
            <Image
              src="/images/healthy-thali.webp"
              alt="A steel thali with dal, sabzi, curd, cucumber salad, rotis and brown rice"
              fill
              quality={70}
              sizes="(min-width: 1024px) 540px, 92vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="why-title" className="display-lg max-w-[13ch] text-ink">
              Why home food and planned cheat meals work
            </h2>
            <p className="lead mt-5 max-w-xl text-muted">
              Most diets fail in the second month, when the special food gets boring and the first party arrives. We plan
              for both from day one.
            </p>
            <ul className="mt-12 border-t border-line">
              {reasons.map((r) => (
                <li key={r.title} className="border-b border-line py-7">
                  <h3 className="display-sm text-ink">{r.title}</h3>
                  <p className="mt-2 max-w-xl text-[16px] leading-7 text-ink-2">{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How the plan adapts */}
      <section aria-labelledby="adapt-title" className="bg-ink py-20 text-white sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 id="adapt-title" className="display-lg max-w-[12ch] text-white">
              The same kitchen, adjusted for your body
            </h2>
            <p className="lead mt-5 max-w-md text-leaf-200">
              Share your blood reports on the first call. If you have PCOS, diabetes or a thyroid condition, your coach
              and one of our doctors shape the plan around it.
            </p>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)] lg:block">
              <Image src="/images/disease-management.webp" alt="" fill quality={70} sizes="460px" className="object-cover" />
            </div>
          </div>
          <ul className="border-t border-white/15">
            {adapts.map((a) => (
              <li key={a.name} className="grid gap-3 border-b border-white/15 py-8 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <h3 className="display-sm text-white">{a.name}</h3>
                <div>
                  <p className="text-[16px] leading-7 text-leaf-200">{a.change}</p>
                  <Link
                    href={a.href}
                    className="mt-3 inline-flex min-h-11 items-center font-semibold text-white underline decoration-2 underline-offset-4 hover:text-brand-300"
                  >
                    {a.link}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Member stories */}
      <section aria-labelledby="stories-title" className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="stories-title" className="display-lg max-w-[13ch] text-ink">
              Members who kept eating ghar ka khana
            </h2>
            <Link
              href="/success-stories"
              className="inline-flex min-h-11 shrink-0 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700"
            >
              All success stories
            </Link>
          </div>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {stories.slice(0, 3).map((s) => (
              <li key={s.slug}>
                <StoryCard story={s} />
              </li>
            ))}
          </ul>
          <StatsRow className="mt-16 border-t border-ink/15 pt-10" />
        </div>
      </section>

      {/* Included / not included */}
      <section aria-labelledby="included-title" className="bg-leaf-200 py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 id="included-title" className="display-lg max-w-[12ch] text-ink">
              What the plan asks of you, and what it doesn&apos;t
            </h2>
            <p className="lead mt-5 max-w-md text-ink-2">
              You need a kitchen, a phone and about ten minutes a day to log your meals. That&apos;s it.
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="display-sm border-b-2 border-ink pb-3 text-ink">What you get</h3>
              <ul className="mt-5 space-y-4">
                {included.map((i) => (
                  <li key={i} className="flex gap-3 text-[16px] leading-7 text-ink">
                    <span aria-hidden="true" className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                      <Check className="size-3.5" />
                    </span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="display-sm border-b-2 border-ink pb-3 text-ink">What you won&apos;t need</h3>
              <ul className="mt-5 space-y-4">
                {notIncluded.map((i) => (
                  <li key={i} className="flex gap-3 text-[16px] leading-7 text-ink-2">
                    <span aria-hidden="true" className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-ink">
                      <Cross className="size-3.5" />
                    </span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Experts */}
      <section aria-labelledby="experts-title" className="py-20 sm:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="experts-title" className="display-lg max-w-[13ch] text-ink">
              The coaches and doctors behind your plan
            </h2>
            <p className="lead max-w-lg text-muted lg:justify-self-end">
              Nutritionists with years of practice plan your meals. Doctors review the plan when your reports need it.
            </p>
          </div>
          <div className="mt-12">
            <ExpertsTabs
              tabs={[
                { label: "Weight management", experts: experts.slice(4) },
                { label: "Disease management", experts: experts.slice(0, 4) },
              ]}
            />
          </div>
          <Link
            href="/experts"
            className="mt-8 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700"
          >
            Meet the whole team
          </Link>
        </div>
      </section>

      {/* Plans */}
      <section aria-labelledby="plans-title" className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="plans-title" className="display-lg max-w-[13ch] text-ink">
                Choose how long you want a coach
              </h2>
              <p className="lead mt-5 max-w-lg text-muted">
                Every plan starts with a free consultation. Your coach will suggest a length based on your goal.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex min-h-11 shrink-0 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700"
            >
              Compare plans and prices
            </Link>
          </div>
          <div className="mt-14">
            <PlanCards plans={plans} />
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
