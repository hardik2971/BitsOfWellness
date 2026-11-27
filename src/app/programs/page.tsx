import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { experts, posts } from "@/lib/data";
import { LinkButton } from "@/components/ui/Button";
import { BulletList, ContactCta, PageHero } from "@/components/sections/Common";
import { AppPromo } from "@/components/sections/Blocks";
import { ArticleTeaser } from "@/components/sections/Cards";
import { ExpertsTabs } from "@/components/sections/ExpertsTabs";
import { BmiCalculator } from "@/components/tools/BmiCalculator";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Weight Management & Disease Management Programs",
  description:
    "Personalised Indian diet programs for weight loss, PCOS/PCOD, diabetes and thyroid. A certified coach plans around home food, and doctors review your plan when your reports need it.",
  path: "/programs",
  keywords: ["weight management program", "PCOD diet program", "thyroid diet plan", "diabetes diet program"],
});

type Program = {
  id: string;
  name: string;
  image: string;
  alt: string;
  who: string;
  changes: string[];
  href: string;
  link: string;
};

const conditions: Program[] = [
  {
    id: "pcos",
    name: "PCOS and PCOD",
    image: "/images/blog-hormonal-foods.webp",
    alt: "Bowls of flaxseeds, pumpkin seeds, almonds, walnuts, spinach, avocado and paneer",
    who: "Women with irregular periods, stubborn weight gain, acne or sugar cravings linked to PCOS or PCOD.",
    changes: [
      "Carbs always paired with protein and fibre",
      "Seed cycling and anti-inflammatory foods",
      "Daily movement your coach sets with you",
      "Plan reviewed by a gynaecologist on our team",
    ],
    href: "/blog/ayurvedic-treatment-for-pcos",
    link: "Read about food and PCOS",
  },
  {
    id: "diabetes",
    name: "Diabetes",
    image: "/images/program-diabetes.webp",
    alt: "Millet rotis with palak dal, a vegetable sabzi and cucumber-tomato salad",
    who: "Adults with type 2 diabetes or prediabetes who want steadier sugar readings alongside their medication.",
    changes: [
      "Low-glycemic grains and millets in place of refined carbs",
      "Meal timing matched to your medicines",
      "Snacks planned to avoid sugar dips",
      "Your coach tracks your readings every week",
    ],
    href: "/blog/insulin-plant-for-diabetics",
    link: "Read about food and diabetes",
  },
  {
    id: "thyroid",
    name: "Thyroid",
    image: "/images/program-thyroid.webp",
    alt: "Eggs, fish, paneer, Brazil nuts, seeds, spinach and salt laid out on a board",
    who: "People with hypothyroidism who feel tired, gain weight easily and find ordinary diets don't move the scale.",
    changes: [
      "Enough iodine, selenium and protein each day",
      "Breakfast planned around your tablet timing",
      "Gentle strength work for a slow metabolism",
      "Plan updated when your TSH report changes",
    ],
    href: "/blog/female-hormonal-balancing-foods",
    link: "Read about hormone-friendly foods",
  },
];

const articleSlugs = [
  "summer-diet-plan-for-weight-loss",
  "ayurvedic-treatment-for-pcos",
  "is-tamarind-good-for-diabetes",
  "low-energy-syndrome-the-health-problem-nobody-talks-about",
];

export default function ProgramsPage() {
  const articles = articleSlugs.map((s) => posts.find((p) => p.slug === s)).filter((p) => p !== undefined);

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Programs", path: "/programs" }])} />

      <PageHero
        tone="forest"
        title="A program for your weight, hormones and blood sugar"
        intro="Every program starts from the same place: the food your family already cooks. What changes is how your coach builds the plate for your body and your reports."
        image={{ src: "/images/programs-hero.webp", alt: "Couple jogging together in a green park at sunrise" }}
        actions={
          <>
            <LinkButton href="/pricing#book" variant="haldi" size="lg">
              Book a free consultation
            </LinkButton>
            <LinkButton
              href="#bmi"
              variant="light"
              size="lg"
              className="!bg-transparent !text-white ring-2 ring-white/40 hover:!bg-white/10"
            >
              Check your BMI first
            </LinkButton>
          </>
        }
      >
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-leaf-200">
          <li>
            <a href="#weight-management" className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/40 decoration-2 underline-offset-4 hover:text-brand-300">
              Weight management
            </a>
          </li>
          <li>
            <a href="#disease-management" className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/40 decoration-2 underline-offset-4 hover:text-brand-300">
              Disease management
            </a>
          </li>
        </ul>
      </PageHero>

      {/* Weight management */}
      <section id="weight-management" aria-labelledby="weight-title" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h2 id="weight-title" className="display-lg max-w-[12ch] text-ink">
              Weight management
            </h2>
            <p className="lead mt-5 max-w-xl text-muted">
              Losing weight is about more than the plate. Your coach looks at how you sleep, how you handle stress and
              when you get hungry, then changes one habit at a time.
            </p>

            <h3 className="display-sm mt-12 text-ink">Weight loss program</h3>
            <dl className="mt-5 border-t border-line">
              <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-semibold text-ink">Who it&apos;s for</dt>
                <dd className="text-[16px] leading-7 text-ink-2">
                  Anyone who wants to lose 5 kg or 30 kg without cutting out rice, roti or family dinners.
                </dd>
              </div>
              <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-semibold text-ink">What changes</dt>
                <dd className="text-[16px] leading-7 text-ink-2">
                  Portions, protein at every meal, a planned cheat meal each week and a steady pace of 2–4 kg a month.
                </dd>
              </div>
            </dl>
            <BulletList className="mt-8" items={["No calorie counting", "Shakes optional, never required", "Cheat meals planned in"]} />
            <LinkButton href="/weight-loss" variant="dark" className="mt-10">
              See the weight loss program
            </LinkButton>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-photo)] sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src="/images/donut-vs-apple.webp"
              alt="Hands holding a doughnut and a green apple"
              fill
              quality={70}
              sizes="(min-width: 1024px) 520px, 92vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* BMI insight */}
      <section id="bmi" aria-labelledby="bmi-title" className="scroll-mt-24 bg-cream py-20 sm:py-28">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 id="bmi-title" className="display-lg max-w-[12ch] text-ink">
              See where you&apos;re starting from
            </h2>
            <p className="lead mt-5 max-w-md text-muted">
              South Asian bodies carry more risk at a lower BMI, so we use the Asian cut-offs: healthy is 18.5 to 22.9.
              Your number is a starting point for the first call, not a verdict.
            </p>
            <Link
              href="/bmi-calculator"
              className="mt-6 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700"
            >
              Open the full BMI calculator
            </Link>
          </div>
          <div className="rounded-[var(--radius-photo)] bg-white p-6 shadow-card sm:p-10">
            <BmiCalculator compact />
          </div>
        </div>
      </section>

      {/* Disease management */}
      <section id="disease-management" aria-labelledby="disease-title" className="scroll-mt-24 bg-ink py-20 text-white sm:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="disease-title" className="display-lg max-w-[12ch] text-white">
              Disease management
            </h2>
            <p className="lead max-w-lg text-leaf-200 lg:justify-self-end">
              Food doesn&apos;t replace your medicine, but the right plate supports it. Your coach works with one of our
              doctors and plans around your reports and prescriptions.
            </p>
          </div>

          <ul className="mt-14 border-t border-white/15">
            {conditions.map((c) => (
              <li key={c.id} id={c.id} className="scroll-mt-24 border-b border-white/15 py-10">
                <article className="grid gap-8 md:grid-cols-[minmax(0,15rem)_1fr] lg:grid-cols-[18rem_1fr_1fr] lg:gap-12">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:row-span-2 md:aspect-square lg:row-span-1">
                    <Image src={c.image} alt={c.alt} fill quality={70} sizes="(min-width: 1024px) 288px, (min-width: 768px) 240px, 92vw" className="object-cover" />
                  </div>
                  <div>
                    <h3 className="display-md text-white">{c.name}</h3>
                    <p className="mt-4 text-[16px] leading-7 text-leaf-200">
                      <span className="font-semibold text-white">Who it&apos;s for: </span>
                      {c.who}
                    </p>
                    <Link
                      href={c.href}
                      className="mt-4 inline-flex min-h-11 items-center font-semibold text-white underline decoration-2 underline-offset-4 hover:text-brand-300"
                    >
                      {c.link}
                    </Link>
                  </div>
                  <div>
                    <p className="font-semibold text-white">What changes in your plan</p>
                    <BulletList className="mt-4" tone="dark" items={c.changes} />
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center">
            <LinkButton href="/pricing#book" variant="haldi" size="lg">
              Book a free consultation
            </LinkButton>
            <p className="max-w-sm text-[15px] leading-6 text-leaf-200">Bring your latest reports. The first call is free and takes 20 minutes.</p>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section aria-labelledby="articles-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <h2 id="articles-title" className="display-lg max-w-[11ch] text-ink">
              Read up before your first call
            </h2>
            <Link
              href="/blog"
              className="mt-6 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700"
            >
              All articles
            </Link>
          </div>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {articles.map((p) => (
              <li key={p.slug}>
                <ArticleTeaser post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Experts */}
      <section aria-labelledby="team-title" className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="team-title" className="display-lg max-w-[12ch] text-ink">
              The people who build your plan
            </h2>
            <p className="lead max-w-lg text-muted lg:justify-self-end">
              Nutritionists plan your meals day to day. Doctors step in for PCOS, diabetes and thyroid reviews.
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

      <AppPromo />

      <ContactCta />
    </>
  );
}
