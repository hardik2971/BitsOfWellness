import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { LinkButton } from "@/components/ui/Button";
import { FileText } from "@/components/ui/Icons";
import { ContactCta, PageHero } from "@/components/sections/Common";
import { MacroCalculator } from "@/components/tools/MacroCalculator";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Fat to Fit: 100-Day Weight Loss Challenge and Free Macro Calculator",
  description:
    "Follow Coach Arjun's 100-day fat to fit challenge. Work out your daily calories, protein, carbs and fats with the free macro calculator, and get 26 free nutrition guides.",
  path: "/fat-to-fit",
  keywords: ["100 day weight loss challenge", "macro calculator", "calorie calculator India", "free diet guide pdf"],
});

/* ------------------------------------------------------------------ */
/* Content                                                              */
/* ------------------------------------------------------------------ */

const phases = [
  {
    days: "Days 1–14",
    title: "Set your starting point",
    body: "Take your measurements, work out your macros and get a first plan built around your own kitchen. The focus is portions, water and sleep.",
  },
  {
    days: "Days 15–45",
    title: "Build the base",
    body: "Protein at every meal, a daily step target and three short home workouts a week. Your plan changes each week from your check-ins.",
  },
  {
    days: "Days 46–80",
    title: "Get past the plateau",
    body: "When the scale slows down, your coach adjusts calories and workouts. You also plan ahead for festivals, weddings and meals out.",
  },
  {
    days: "Days 81–100",
    title: "Make it stick",
    body: "Move towards maintenance calories and settle the routines you'll keep once the challenge is over.",
  },
];

const toolkit = [
  {
    title: "Macro calculator",
    body: "Your daily calories, protein, carbs and fats for a safe rate of loss.",
    href: "#macro-calculator",
    link: "Work out my macros",
  },
  {
    title: "26 free nutrition guides",
    body: "Short guides on cravings, gut health, protein, eating out and more.",
    href: "#store",
    link: "Browse the guides",
  },
  {
    title: "A coach and a daily plan",
    body: "Challenge members get a personal plan on the app and a coach to check in with every day.",
    href: "/pricing#plans",
    link: "Compare plans",
  },
];

const guides = [
  "High Thermogenesis Effect Foods",
  "Acidity and Bloating: An Indian Guide",
  "Foods That Naturally Boost GLP-1",
  "Vegetarian High-Protein Diet Plan",
  "Healthy Navratri Guide",
  "Metabolism Boosting Guide",
  "Caffeine Consumption Guidebook",
  "Homemade Wheat Momos Recipe",
  "Indian Food for Gut Health",
  "Junk Food Addiction and Dilemma",
  "Sweet Sugar Substitutes",
  "When Your Weight Is Stuck",
  "Nutrient Density",
  "The Satiety Index of Common Foods",
  "Food Cravings and Their Sources",
  "Guide to OMAD",
  "Wedding Guide",
  "DIAAS for Indian Food",
  "Alcohol Guide",
  "Glycemic Index and Sugar Substitutes",
  "Weight Loss Supplements and Their Side Effects",
  "Indian Foods Bloating Guide",
  "Guide to Reducing Inflammation",
  "Food Combinations",
  "Lowest Calorie Treat Options",
  "Healthy Protein Sources",
];

const guideHref = (g: string) => `${site.whatsappHref}?text=${encodeURIComponent(`Hi, please send me the "${g}" guide.`)}`;

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

export default function FatToFitPage() {
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${site.name} Macro Calculator`,
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  };

  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Fat to Fit Journey", path: "/fat-to-fit" }]), appLd]} />

      <PageHero
        tone="leaf"
        title="Lose it with Coach Arjun in 100 days"
        intro="Our head coach put on 30 kg on purpose to show that anyone can lose weight with the right guidance. Now he's losing it over 100 days, in public, on home food. Follow along, or do the challenge with him."
        image={{
          src: "/images/fat-to-fit-hero.webp",
          alt: "A man measuring his waist with a tape at the start of a fitness challenge",
        }}
        actions={
          <>
            <LinkButton href="/pricing#book" variant="haldi" size="lg">
              Book a free consultation
            </LinkButton>
            <LinkButton href="#macro-calculator" variant="outline" size="lg">
              Calculate my macros
            </LinkButton>
          </>
        }
      />

      {/* The challenge */}
      <section aria-labelledby="challenge-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="challenge-title" className="display-lg max-w-[11ch] text-ink">
              What the 100 days look like
            </h2>
            <p className="lead mt-5 max-w-md text-muted">
              Four phases, each with one job. You eat the food your family cooks the whole way through, with no compulsory
              shakes and no crash days.
            </p>
          </div>
          <ol className="border-b border-line">
            {phases.map((p) => (
              <li key={p.days} className="grid gap-2 border-t border-line py-8 sm:grid-cols-[9rem_1fr] sm:gap-8">
                <p className="text-lg font-semibold text-leaf-700">{p.days}</p>
                <div>
                  <h3 className="display-sm text-ink">{p.title}</h3>
                  <p className="mt-2 max-w-lg text-[16px] leading-7 text-ink-2">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Toolkit */}
      <section aria-labelledby="toolkit-title" className="bg-cream py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)]">
            <Image
              src="/images/toolkit-flatlay.webp"
              alt="A measuring tape, meal plan notebook, apple, almonds and dumbbells on a table"
              fill
              quality={70}
              sizes="(min-width: 1024px) 600px, 92vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="toolkit-title" className="display-lg max-w-[12ch] text-ink">
              Your personalised toolkit
            </h2>
            <ul className="mt-10 border-b border-ink/15">
              {toolkit.map((t) => (
                <li key={t.title} className="border-t border-ink/15 py-6">
                  <h3 className="display-sm text-ink">{t.title}</h3>
                  <p className="mt-2 max-w-md text-[16px] leading-7 text-ink-2">{t.body}</p>
                  <Link
                    href={t.href}
                    className="mt-2 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700"
                  >
                    {t.link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Macro calculator */}
      <section id="macro-calculator" aria-labelledby="macro-title" className="bg-ink py-20 text-white sm:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="macro-title" className="display-lg max-w-[13ch] text-white">
              Work out your daily calories and macros
            </h2>
            <p className="lead max-w-lg text-leaf-200 lg:justify-self-end">
              Enter your height, weight, age and how active you are. The calculator estimates your daily calories with the
              Mifflin–St Jeor equation, then splits them into protein, fat and carbs.
            </p>
          </div>

          <div className="mt-12 rounded-[var(--radius-photo)] bg-white p-6 text-ink shadow-card sm:p-10">
            <MacroCalculator />
          </div>

          <p className="mt-6 max-w-3xl text-[15px] leading-6 text-leaf-200">
            These are estimates for healthy adults. If you&apos;re pregnant, under 18, or managing diabetes, thyroid or
            another condition, talk to your doctor or a coach before changing how you eat.
          </p>
        </div>
      </section>

      {/* Free guides */}
      <section id="store" aria-labelledby="store-title" className="py-20 sm:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="store-title" className="display-lg max-w-[12ch] text-ink">
              Free nutrition guides
            </h2>
            <p className="lead max-w-lg text-muted lg:justify-self-end">
              26 short guides written by our coaches. Tap any guide and we&apos;ll send you the PDF on WhatsApp.
            </p>
          </div>

          <ul className="mt-12 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <li key={g} className="border-b border-line">
                <a
                  href={guideHref(g)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-16 items-center gap-4 py-3 text-[16px] leading-6 text-ink"
                >
                  <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-leaf-100 text-leaf-700 group-hover:bg-leaf-200">
                    <FileText className="size-5" />
                  </span>
                  <span className="group-hover:text-brand-700 group-hover:underline group-hover:underline-offset-4">{g}</span>
                  <span className="sr-only"> (PDF guide, request on WhatsApp, opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
