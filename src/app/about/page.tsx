import type { Metadata } from "next";
import { site } from "@/lib/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { getExperts } from "@/lib/cms";
import { ContactCta, PageHero, StatsRow } from "@/components/sections/Common";
import { ExpertCard } from "@/components/sections/Cards";
import { LinkButton } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "About Us",
  description: `${site.name} helps people lose weight and manage PCOS, diabetes and thyroid with home-cooked Indian food and a dedicated certified coach.`,
  path: "/about",
  keywords: ["about Bites Of Wellness", "online dietitian India", "Indian diet coaching"],
});

export const revalidate = 300;

const beliefs = [
  { title: "Home food first", text: "Dal, roti, sabzi and rice stay on the plate. We change portions, pairings and timing — not your kitchen." },
  { title: "A real coach, every week", text: "One certified coach knows your routine, checks in, adjusts the plan and answers on WhatsApp." },
  { title: "Medicine-aware plans", text: "For PCOS, diabetes and thyroid, plans are built around your reports and medication, and reviewed by our doctors." },
  { title: "Nothing compulsory", text: "Shakes and supplements are optional. You get results from food habits you can keep for life." },
];

export default async function AboutPage() {
  const experts = (await getExperts()).slice(0, 4);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About us", path: "/about" }])} />
      <PageHero
        title="Healthy eating that fits an Indian home"
        intro={`${site.name} pairs you with a certified nutrition coach who builds your plan around the food you already cook — for weight loss and lifestyle conditions like PCOS, diabetes and thyroid.`}
        actions={
          <>
            <LinkButton href="/consultation" variant="haldi" size="lg">
              Book a free consultation
            </LinkButton>
            <LinkButton href="/experts" variant="outline" size="lg">
              Meet our experts
            </LinkButton>
          </>
        }
      />
      <StatsRow className="py-14" />
      <section aria-labelledby="beliefs-title" className="bg-cream py-16 sm:py-20">
        <div className="container-x">
          <h2 id="beliefs-title" className="display-lg max-w-[14ch] text-ink">
            What we believe
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {beliefs.map((b) => (
              <li key={b.title} className="rounded-3xl bg-white p-6 sm:p-8">
                <h3 className="display-sm text-ink">{b.title}</h3>
                <p className="mt-3 text-[16px] leading-7 text-ink-2">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {experts.length ? (
        <section aria-labelledby="team-title" className="py-16 sm:py-20">
          <div className="container-x">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 id="team-title" className="display-lg max-w-[14ch] text-ink">
                The people behind your plan
              </h2>
              <LinkButton href="/experts" variant="outline">
                See the full team
              </LinkButton>
            </div>
            <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {experts.map((e) => (
                <li key={e.name}>
                  <ExpertCard expert={e} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <ContactCta />
    </>
  );
}
