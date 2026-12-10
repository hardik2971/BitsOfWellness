import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Medical Disclaimer",
  description: `How to use the information, plans and products on ${site.name} safely alongside advice from your doctor.`,
  path: "/disclaimer",
});

const points = [
  {
    h: "Not a substitute for medical care",
    p: `${site.name} provides nutrition and lifestyle coaching. It does not diagnose, treat or cure any disease, and it does not replace advice, diagnosis or treatment from your doctor. Never stop or change prescribed medicine without talking to your doctor.`,
  },
  {
    h: "Talk to your doctor first if…",
    p: "you are pregnant or breastfeeding, under 18, have kidney, liver or heart disease, an eating disorder, take insulin or blood-sugar medicines, or have any condition your doctor is treating. Your coach will ask about these before building a plan.",
  },
  {
    h: "Results vary",
    p: "Weight loss and health outcomes depend on your starting point, medical history, consistency and many other factors. Member stories describe individual experiences and are not a promise of the same result.",
  },
  {
    h: "Articles and tools",
    p: "Blog articles, calculators (BMI, macros) and app content are for general education. They are written or reviewed by our nutrition team but cannot account for your individual health.",
  },
  {
    h: "Products",
    p: "Products sold in our app's store are optional and never required to follow a plan. They are not intended to diagnose, treat, cure or prevent any disease. Read the label and ask your doctor if you have a medical condition.",
  },
  {
    h: "In an emergency",
    p: "If you feel unwell — dizziness, chest pain, very low or high blood sugar — stop and seek medical help immediately. Our coaches cannot provide emergency care.",
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Disclaimer", path: "/disclaimer" }])} />
      <article className="container-x max-w-3xl py-14 sm:py-20">
        <h1 className="display-xl text-ink">Medical disclaimer</h1>
        <p className="lead mt-5 text-muted">Please read this before following any plan, article or product on this site or in our app.</p>
        {points.map((x) => (
          <section key={x.h} className="mt-10">
            <h2 className="display-sm text-ink">{x.h}</h2>
            <p className="mt-3 text-[16px] leading-7 text-ink-2">{x.p}</p>
          </section>
        ))}
        <p className="mt-12 text-[15px] text-muted">
          See also our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy policy</Link>. Questions?{" "}
          <Link href="/contact" className="underline">Contact us</Link>.
        </p>
      </article>
    </>
  );
}
