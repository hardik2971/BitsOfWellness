import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { plans } from "@/lib/data";
import { getFaqs, getShopPlans } from "@/lib/cms";
import Link from "next/link";
import { buttonClass, LinkButton } from "@/components/ui/Button";
import { ContactCta, FaqSection, PageHero, PlanCards } from "@/components/sections/Common";
import { TestimonialMarquee } from "@/components/sections/Blocks";
import { LeadForm } from "@/components/tools/LeadForm";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Diet Plan Pricing: 3, 6, 9 and 12 Month Coaching Plans",
  description:
    "Compare 3, 6, 9 and 12 month diet plans with a dedicated nutrition coach. See what each plan includes, which length suits your goal, and book a free consultation for an exact quote.",
  path: "/pricing",
  keywords: ["diet plan cost", "weight loss plan price", "online dietitian fees", "paid diet plan India"],
});

/* ------------------------------------------------------------------ */
/* Content                                                              */
/* ------------------------------------------------------------------ */

const lengths = [
  {
    months: 3,
    suits: "You want to lose your first 5–7 kg and have no medical condition to manage.",
    focus: "Learn portion sizes on your own food, fix meal timing and build a daily routine.",
  },
  {
    months: 6,
    suits: "You want to lose 8–15 kg, or you have early PCOS, thyroid or pre-diabetes.",
    focus: "Steady loss month on month, plus live sessions and home workout videos.",
  },
  {
    months: 9,
    recommended: true,
    suits: "You have 15 kg or more to lose, or you've tried before and the weight came back.",
    focus: "Time to lose it slowly and practise keeping it off, with habit and stress sessions.",
  },
  {
    months: 12,
    suits: "You're managing PCOS, diabetes or thyroid alongside your doctor's treatment.",
    focus: "A full year of seasons, festivals and report reviews, with a 60-day pause if life gets busy.",
  },
];

const included = [
  {
    title: "A plan built on your kitchen",
    body: "Your coach plans around what your family already cooks, your work hours and your reports. No imported superfoods.",
  },
  {
    title: "Changes every week",
    body: "Your plan is updated each week from your weigh-ins, measurements and how you felt, so it never goes stale.",
  },
  {
    title: "A coach you can message",
    body: "Ask about a wedding menu or a missed meal on the app and get an answer the same day, not at your next appointment.",
  },
  {
    title: "Treats planned in",
    body: "Sweets, chai and weekend meals out are part of the plan, so one samosa doesn't turn into a lost week.",
  },
];

const compare = [
  {
    topic: "The food",
    free: "The same chart for everyone, often with foods you don't cook at home.",
    coach: "Meals built from your family's recipes, adjusted for your taste and budget.",
  },
  {
    topic: "When you get stuck",
    free: "Nobody notices when the scale stops moving, so most people quit.",
    coach: "Your coach spots the plateau in your logs and changes the plan that week.",
  },
  {
    topic: "Your health reports",
    free: "Written without knowing about your thyroid, sugar levels or medicines.",
    coach: "Planned around your reports and your doctor's advice, with specialists for PCOS, diabetes and thyroid.",
  },
  {
    topic: "Staying consistent",
    free: "Motivation fades after the first two weeks.",
    coach: "Daily check-ins and a person who expects to hear from you.",
  },
  {
    topic: "After the weight comes off",
    free: "The chart ends and old habits come back.",
    coach: "Support is tapered slowly so the new habits stay after your plan ends.",
  },
];

const callSteps = [
  "A coach calls you within 24 hours, at a time you choose.",
  "You talk through your routine, food habits, reports and goal for about 20 minutes.",
  "You get an honest recommendation on plan length and an exact price. No obligation to join.",
];

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

// FAQs come from the admin panel; refresh at most every 5 minutes.
export const revalidate = 300;

export default async function PricingPage() {
  const [pricingFaqs, shop] = await Promise.all([getFaqs("Pricing"), getShopPlans()]);
  const offersLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${site.name} Personalised Diet Plans`,
    description: "Personalised weight loss and lifestyle-condition diet plans with a dedicated nutrition coach.",
    provider: { "@type": "Organization", name: site.name },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Diet plans",
      itemListElement: plans.map((p) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: `${p.months} Month Diet Plan` },
      })),
    },
  };

  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]), faqLd(pricingFaqs), offersLd]} />

      <PageHero
        tone="forest"
        title="Pay for a coach, not another diet chart"
        intro="Every plan gives you a certified nutrition coach, a diet built around home-cooked Indian food and weekly changes as you progress. You only choose how long you want support for."
        image={{ src: "/images/pricing-hero.webp", alt: "A woman meditating calmly in her living room" }}
        actions={
          <>
            <LinkButton href="#book" variant="haldi" size="lg">
              Book a free consultation
            </LinkButton>
            <LinkButton href="#plans" variant="light" size="lg" className="!bg-transparent !text-white ring-2 ring-white/40 hover:!bg-white/10">
              Compare plans
            </LinkButton>
          </>
        }
      />

      {/* Choosing a plan length */}
      <section aria-labelledby="choose-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 id="choose-title" className="display-lg max-w-[12ch] text-ink">
              How long should your plan be?
            </h2>
            <p className="lead mt-5 max-w-sm text-muted">
              Healthy weight loss is 2–4 kg a month. Pick the length that gives your goal enough time, then add a
              little for keeping it off.
            </p>
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-ink-2">
              Not sure? Your coach will recommend a length on the free call, and you can move to a longer plan later.
            </p>
          </div>

          <div role="region" aria-labelledby="choose-title" tabIndex={0} className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Which plan length suits which goal</caption>
              <thead>
                <tr className="border-b-2 border-ink text-sm text-muted">
                  <th scope="col" className="w-40 py-3 pl-4 pr-4 font-semibold">
                    Plan
                  </th>
                  <th scope="col" className="py-3 pr-6 font-semibold">
                    Suits you if
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    What the time is for
                  </th>
                </tr>
              </thead>
              <tbody>
                {lengths.map((l) => (
                  <tr key={l.months} className={`border-b border-line align-top ${l.recommended ? "bg-leaf-100" : ""}`}>
                    <th scope="row" className="py-6 pl-4 pr-4 font-normal">
                      <span className="display-sm block text-ink">{l.months} months</span>
                      {l.recommended ? (
                        <span className="mt-2 inline-block rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-ink">Most chosen</span>
                      ) : null}
                    </th>
                    <td className="py-6 pr-6 text-[16px] leading-7 text-ink">{l.suits}</td>
                    <td className="py-6 pr-4 text-[16px] leading-7 text-ink-2">{l.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" aria-labelledby="plans-title" className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="plans-title" className="display-lg max-w-[13ch] text-ink">
              What each plan includes
            </h2>
            <p className="lead max-w-lg text-muted lg:justify-self-end">
              Price depends on plan length and your health needs. You&apos;ll get an exact quote on your free
              consultation, before you pay anything.
            </p>
          </div>
          <div className="mt-14">
            <PlanCards plans={plans} />
          </div>
        </div>
      </section>

      {shop.length ? (
        <section id="buy" aria-labelledby="buy-title" className="bg-white py-20 sm:py-24">
          <div className="container-x">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <h2 id="buy-title" className="display-lg max-w-[14ch] text-ink">
                Know what you want? Start today
              </h2>
              <p className="lead max-w-lg text-muted lg:justify-self-end">
                Pay securely online with UPI, cards or net banking. Your coach calls you within 24 hours of payment.
              </p>
            </div>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {shop.map((p) => {
                const off = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
                return (
                  <li key={p.id} className={`flex flex-col rounded-3xl p-6 ${p.recommended ? "bg-ink text-white shadow-card" : "border border-line bg-cream"}`}>
                    <p className={`text-sm font-semibold uppercase tracking-wide ${p.recommended ? "text-brand-300" : "text-leaf-700"}`}>{p.durationLabel}</p>
                    <h3 className={`mt-1 text-xl font-semibold ${p.recommended ? "text-white" : "text-ink"}`}>{p.name}</h3>
                    <p className="mt-4 flex items-baseline gap-2">
                      <span className="display-md">₹{p.price.toLocaleString("en-IN")}</span>
                      {off ? <span className={`text-sm line-through ${p.recommended ? "text-leaf-200" : "text-muted"}`}>₹{p.mrp.toLocaleString("en-IN")}</span> : null}
                    </p>
                    {off ? <p className={`text-sm ${p.recommended ? "text-leaf-200" : "text-muted"}`}>Save {off}%</p> : null}
                    <Link
                      href={`/checkout/plan/${p.id}`}
                      className={buttonClass(p.recommended ? "haldi" : "dark", "sm", "mt-6 w-full !shadow-none")}
                      aria-label={`Buy the ${p.durationLabel} ${p.name}`}
                    >
                      Buy now
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Included in every plan */}
      <section aria-labelledby="included-title" className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)] lg:aspect-[4/5]">
            <Image
              src="/images/healthy-thali.webp"
              alt="A balanced Indian thali with dal, sabzi, roti, brown rice, salad and curd"
              fill
              quality={70}
              sizes="(min-width: 1024px) 560px, 92vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="included-title" className="display-lg max-w-[12ch] text-ink">
              In every plan, whatever the length
            </h2>
            <ul className="mt-10 border-b border-line">
              {included.map((i) => (
                <li key={i.title} className="border-t border-line py-6">
                  <h3 className="display-sm text-ink">{i.title}</h3>
                  <p className="mt-2 max-w-lg text-[16px] leading-7 text-ink-2">{i.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Paid coaching vs free diet charts */}
      <section aria-labelledby="why-title" className="bg-ink py-20 text-white sm:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="why-title" className="display-lg max-w-[14ch] text-white">
              Why a coach works where a free diet chart doesn&apos;t
            </h2>
            <p className="lead max-w-lg text-leaf-200 lg:justify-self-end">
              Most of our members tried a free chart first. Here&apos;s what they told us was missing.
            </p>
          </div>

          <ul className="mt-14 border-t border-white/15">
            {compare.map((c) => (
              <li key={c.topic} className="grid gap-4 border-b border-white/15 py-7 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-8">
                <h3 className="display-sm text-white">{c.topic}</h3>
                <p className="text-[16px] leading-7 text-leaf-200">
                  <span className="block text-sm font-semibold text-white/80">A free chart</span>
                  {c.free}
                </p>
                <p className="text-[16px] leading-7 text-white">
                  <span className="block text-sm font-semibold text-brand-300">Your coach</span>
                  {c.coach}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TestimonialMarquee />

      {/* Booking */}
      <section id="book" aria-labelledby="book-title" className="bg-leaf-200 py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 id="book-title" className="display-lg max-w-[12ch] text-ink">
              Book your free consultation
            </h2>
            <p className="lead mt-5 max-w-md text-ink-2">
              Share a few details and a certified coach will call you. Bring your questions and any recent reports.
            </p>
            <h3 className="display-sm mt-12 text-ink">What happens next</h3>
            <ol className="mt-6 space-y-6">
              {callSteps.map((s, i) => (
                <li key={s} className="grid grid-cols-[2.75rem_1fr] items-start gap-4">
                  <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-white text-lg font-semibold text-ink">
                    {i + 1}
                  </span>
                  <p className="pt-2 text-[16px] leading-7 text-ink-2">{s}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[var(--radius-photo)] bg-white p-6 shadow-card sm:p-10">
            <LeadForm />
          </div>
        </div>
      </section>

      <FaqSection faqs={pricingFaqs} title="Questions about plans and pricing" viewAll={false} />

      <ContactCta />
    </>
  );
}
