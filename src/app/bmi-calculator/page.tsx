import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { getFaqs } from "@/lib/cms";
import { LinkButton } from "@/components/ui/Button";
import { ContactCta, FaqSection, PageHero } from "@/components/sections/Common";
import { BlogSection } from "@/components/sections/Blocks";
import { BmiCalculator } from "@/components/tools/BmiCalculator";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "BMI Calculator – Check Your Body Mass Index (Asian Range)",
  description:
    "Free BMI calculator for men and women. Enter height in feet or cm and weight in kg to check your body mass index against Asian-Indian health ranges.",
  path: "/bmi-calculator",
  keywords: ["BMI calculator", "body mass index calculator", "BMI for Indians", "Asian BMI range", "healthy weight calculator"],
});

const ranges = [
  { label: "Underweight", asian: "Below 18.5", who: "Below 18.5" },
  { label: "Healthy weight", asian: "18.5 to 22.9", who: "18.5 to 24.9" },
  { label: "Overweight", asian: "23 to 24.9", who: "25 to 29.9" },
  { label: "Obese", asian: "25 and above", who: "30 and above" },
];

const checks = [
  {
    title: "Want a healthier routine, not just a lower number?",
    body: "On your free call, a coach walks you through a short lifestyle check: sleep, stress, activity and what's on your plate most days.",
    cta: "Book the lifestyle check",
    image: "/images/healthy-thali.webp",
    alt: "A home-style Indian thali with dal, sabzi, roti and salad",
  },
  {
    title: "Worried about PCOD symptoms?",
    body: "Irregular periods, acne or weight around the middle? Our screening questions help you and your coach decide whether it's time to see a gynaecologist.",
    cta: "Book the PCOD check",
    image: "/images/blog-hormonal-foods.webp",
    alt: "Seeds, nuts and fresh vegetables laid out on a table",
  },
];

// FAQs come from the admin panel; refresh at most every 5 minutes.
export const revalidate = 300;

export default async function BmiPage() {
  const generalFaqs = await getFaqs("General");
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${site.name} BMI Calculator`,
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  };
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "BMI Calculator", path: "/bmi-calculator" }]), appLd, faqLd(generalFaqs)]} />

      <PageHero
        tone="leaf"
        id="bmi-title"
        title="BMI calculator for Indian adults"
        intro="Check your body mass index against the Asian cut-offs doctors in India use. It takes ten seconds, and nothing you type leaves your browser."
      >
        <div className="mt-10 rounded-[2rem] bg-white p-5 shadow-card sm:p-8 lg:p-10">
          <BmiCalculator />
        </div>
      </PageHero>

      <section aria-labelledby="about-bmi-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="about-bmi-title" className="display-lg max-w-[12ch] text-ink">
              What your BMI number means
            </h2>
            <p className="lead mt-5 max-w-sm text-muted">
              A quick guide to the maths, the ranges we use for South Asian adults and what BMI leaves out.
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            <article className="py-8">
              <h3 className="display-sm text-ink">How BMI is calculated</h3>
              <p className="mt-3 text-[16px] leading-7 text-ink-2 sm:text-[17px]">
                BMI is your weight in kilograms divided by your height in metres, squared. Someone who weighs 65 kg and is
                1.63 m (5 ft 4 in) tall has a BMI of 65 ÷ (1.63 × 1.63), which is 24.5.
              </p>
              <p className="mt-3 text-[16px] leading-7 text-ink-2 sm:text-[17px]">
                The same formula applies to men and women. It isn&apos;t meant for children, teenagers or pregnant women,
                who need age- or stage-specific charts.
              </p>
            </article>

            <article className="py-8">
              <h3 className="display-sm text-ink">Why the Asian ranges are lower</h3>
              <p className="mt-3 text-[16px] leading-7 text-ink-2 sm:text-[17px]">
                At the same BMI, South Asians tend to carry more body fat, especially around the waist, than people of
                European descent. That raises the risk of type 2 diabetes and heart disease at a lower weight. So a WHO
                expert group and Indian clinical guidelines use lower cut-offs: 23 for overweight and 25 for obesity.
              </p>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[20rem] text-left text-[15px]">
                  <caption className="sr-only">BMI ranges for Asian-Indian adults compared with the international WHO ranges</caption>
                  <thead className="bg-leaf-100 text-ink">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Asian-Indian</th>
                      <th scope="col" className="px-4 py-3 font-semibold">International</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line text-ink-2">
                    {ranges.map((r) => (
                      <tr key={r.label}>
                        <th scope="row" className="px-4 py-3 font-semibold text-ink">{r.label}</th>
                        <td className="px-4 py-3 tabular-nums">{r.asian}</td>
                        <td className="px-4 py-3 tabular-nums">{r.who}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="py-8">
              <h3 className="display-sm text-ink">What BMI can&apos;t tell you</h3>
              <p className="mt-3 text-[16px] leading-7 text-ink-2 sm:text-[17px]">
                BMI doesn&apos;t separate muscle from fat, so athletes can read as overweight. It also misses where fat
                sits. Measure your waist at the level of your navel as well: for Indian adults, above 90 cm for men or
                80 cm for women is worth discussing with a doctor, whatever your BMI.
              </p>
            </article>

            <article className="py-8">
              <h3 className="display-sm text-ink">What to do with your number</h3>
              <p className="mt-3 text-[16px] leading-7 text-ink-2 sm:text-[17px]">
                Treat it as a starting point. If you&apos;re above the healthy range, losing even 5% of your weight can
                improve blood sugar, blood pressure and energy. Pair your BMI with recent blood reports and a coach can
                build a plan around the food you already cook.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="checks-title" className="bg-leaf-200 py-20 sm:py-28">
        <div className="container-x">
          <h2 id="checks-title" className="display-lg max-w-[14ch] text-ink">
            Go beyond one number
          </h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {checks.map((c) => (
              <li key={c.title} className="flex flex-col overflow-hidden rounded-[var(--radius-photo)] bg-white sm:flex-row md:flex-col xl:flex-row">
                <div className="relative aspect-[16/9] shrink-0 sm:aspect-auto sm:w-2/5 md:aspect-[16/9] md:w-full xl:aspect-auto xl:w-2/5">
                  <Image src={c.image} alt={c.alt} fill quality={70} sizes="(min-width: 1280px) 240px, (min-width: 768px) 45vw, (min-width: 640px) 40vw, 92vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="display-sm text-ink">{c.title}</h3>
                  <p className="mt-3 text-[16px] leading-7 text-ink-2">{c.body}</p>
                  <div className="mt-auto pt-6">
                    <LinkButton href="/pricing#book" variant="dark">
                      {c.cta}
                    </LinkButton>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection faqs={generalFaqs} />
      <BlogSection title="Read before you eat" bg="bg-cream" />
      <ContactCta />
    </>
  );
}
