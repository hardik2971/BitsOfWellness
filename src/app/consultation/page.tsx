import type { Metadata } from "next";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { getFaqs } from "@/lib/cms";
import { LeadForm, type CallSlot } from "@/components/tools/LeadForm";
import { adminGet } from "@/lib/admin-api";
import { FaqSection, StatsRow } from "@/components/sections/Common";
import { TestimonialMarquee } from "@/components/sections/Blocks";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Book a Free Diet Consultation",
  description:
    "Book a free 20-minute call with a certified nutrition coach. Talk through your routine, reports and goal, and get an honest plan recommendation. No obligation.",
  path: "/consultation",
  keywords: ["free diet consultation", "talk to a dietitian", "nutritionist consultation India"],
});

export const revalidate = 300;

const steps = [
  "A coach calls you within 24 hours, at a time you choose.",
  "You talk through your routine, food habits, reports and goal for about 20 minutes.",
  "You get an honest recommendation on plan length and an exact price. No obligation to join.",
];

const bring = ["Your current weight and height", "Recent blood reports (thyroid, sugar, lipid profile) if you have them", "A typical day of meals", "Any medicines you take"];

export default async function ConsultationPage() {
  const [faqs, open] = await Promise.all([getFaqs("General"), adminGet<{ slots: CallSlot[] }>("/slots", 60)]);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Free consultation", path: "/consultation" }])} />
      <section aria-labelledby="consult-title" className="bg-leaf-200 py-14 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h1 id="consult-title" className="display-xl max-w-[12ch] text-ink">
              Talk to a coach, free
            </h1>
            <p className="lead mt-5 max-w-md text-ink-2">
              A 20-minute call with a certified nutrition coach. Bring your questions and any recent reports.
            </p>
            <h2 className="display-sm mt-10 text-ink">What happens next</h2>
            <ol className="mt-6 space-y-6">
              {steps.map((s, i) => (
                <li key={s} className="grid grid-cols-[2.75rem_1fr] items-start gap-4">
                  <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-white text-lg font-semibold text-ink">
                    {i + 1}
                  </span>
                  <p className="pt-2 text-[16px] leading-7 text-ink-2">{s}</p>
                </li>
              ))}
            </ol>
            <h2 className="display-sm mt-10 text-ink">Useful to have ready</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-7 text-ink-2">
              {bring.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="self-start rounded-[var(--radius-photo)] bg-white p-6 shadow-card sm:p-10">
            <LeadForm slots={open?.slots ?? []} />
          </div>
        </div>
      </section>
      <StatsRow className="py-14" />
      <TestimonialMarquee />
      <FaqSection faqs={faqs} />
    </>
  );
}
