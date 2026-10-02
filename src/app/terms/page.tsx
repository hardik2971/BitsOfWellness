import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Terms and Conditions",
  description: `The terms for using ${site.name}: free consultations, coaching plans, payments, pauses and refunds, health disclaimers and your responsibilities.`,
  path: "/terms",
});

const UPDATED = "2026-10-02";

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms apply when you use the {site.name} website, mobile app, WhatsApp support or any of our coaching
          plans (together, the &ldquo;Service&rdquo;). The Service is run by {site.legalName}, India (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;). By booking a consultation, buying a plan or using the app, you agree to these terms and to our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
        <p>If you don&apos;t agree, please don&apos;t use the Service.</p>
      </>
    ),
  },
  {
    id: "medical",
    title: "Not a substitute for medical care",
    body: (
      <>
        <p>
          Our coaches are qualified nutritionists and dietitians, and some plans include doctor consultations. Even so,
          the Service gives nutrition and lifestyle guidance. It does not diagnose, treat or cure any disease, and it is
          not emergency care.
        </p>
        <ul>
          <li>Keep seeing your own doctor. Never stop or change medication because of a diet plan without their advice.</li>
          <li>Tell your coach about any condition, pregnancy, allergy, eating disorder or medication before you start.</li>
          <li>If you feel unwell on a plan, stop and contact your doctor. In an emergency, call 112.</li>
        </ul>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Who can use the Service",
    body: (
      <p>
        You must be 18 or older, or have a parent or guardian book and supervise the plan for you. Plans are not suitable
        during pregnancy or breastfeeding unless your doctor approves and your coach knows. You agree to give accurate
        information about your health, as your plan depends on it.
      </p>
    ),
  },
  {
    id: "consultation",
    title: "Free consultation",
    body: (
      <p>
        The first consultation is a free call of about 20 minutes to understand your goals and recommend a plan. There
        is no obligation to buy. By booking, you agree that we may call or WhatsApp you on the number you give, about
        your booking and plan options.
      </p>
    ),
  },
  {
    id: "plans",
    title: "Plans, payment and pricing",
    body: (
      <>
        <p>
          Plans run for a fixed length (for example 3, 6, 9 or 12 months), starting on the day your coach shares your first
          plan. What each plan includes is shown on the <Link href="/pricing">pricing page</Link> and confirmed before
          you pay. Prices are in Indian rupees and include GST unless stated otherwise.
        </p>
        <p>
          Payments are processed by our payment partners. We never see or store your full card or UPI details. Offers and
          discounts can&apos;t be combined unless we say so, and apply only for the period shown.
        </p>
      </>
    ),
  },
  {
    id: "pause-refund",
    title: "Pauses, cancellations and refunds",
    body: (
      <>
        <ul>
          <li>
            <strong>Pauses:</strong> plans that include a pause let you stop the clock for the number of days shown on your
            plan (for example during travel or illness). Ask your coach to start and end a pause.
          </li>
          <li>
            <strong>Cancel within 7 days:</strong> if you change your mind within 7 days of payment and before your first
            personalised plan is delivered, we refund the full amount.
          </li>
          <li>
            <strong>After that:</strong> because your plan and coach time are set aside for you, fees are not refundable
            once the plan has started, except where the law requires a refund or we fail to provide the Service.
          </li>
        </ul>
        <p>Approved refunds go back to the original payment method within 7–10 working days.</p>
      </>
    ),
  },
  {
    id: "results",
    title: "Results",
    body: (
      <p>
        Weight loss and health results depend on your starting point, health, how closely you follow the plan, sleep,
        stress and other factors outside our control. Member stories on this site describe individual experiences. They
        are not a promise of the same result for you.
      </p>
    ),
  },
  {
    id: "your-account",
    title: "Your account and conduct",
    body: (
      <ul>
        <li>Keep your app login private. You are responsible for activity on your account.</li>
        <li>Your plan is for you alone. Don&apos;t share, resell or publish it.</li>
        <li>Treat coaches and staff with respect. We may end the Service, without refund, for abuse or harassment.</li>
        <li>Don&apos;t misuse the website or app, for example by trying to break its security or scrape its content.</li>
      </ul>
    ),
  },
  {
    id: "content",
    title: "Our content",
    body: (
      <p>
        Plans, recipes, videos, articles, guides and the {site.name} name and logo belong to us or our licensors. You may
        use them for your own, personal use while you are a member. Comments you post on the site may be moderated and
        removed.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limits of our responsibility",
    body: (
      <p>
        We provide the Service with reasonable care and skill. To the extent the law allows, we are not responsible for
        loss caused by information you didn&apos;t share with us, advice you chose not to follow, or events outside our
        reasonable control. Our total liability for any claim is limited to the fees you paid for the plan concerned.
        Nothing in these terms limits rights you have under the Consumer Protection Act, 2019.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The date at the top shows the latest version. If a change affects a
        plan you have already paid for, we&apos;ll tell you by email or WhatsApp before it applies.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law and complaints",
    body: (
      <p>
        These terms are governed by the laws of India. If you have a complaint, contact us first at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> and we&apos;ll aim to resolve it within 15 days. Any dispute that
        can&apos;t be resolved will be handled by the courts with jurisdiction over our registered office.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Terms and Conditions", path: "/terms" }])} />
      <LegalPage
        title="Terms and conditions"
        intro="The rules for using our website, app and coaching plans, written as plainly as we can. Please read them before you book a plan."
        updated={UPDATED}
        sections={sections}
        other={{ href: "/privacy", label: "Privacy Policy" }}
      />
    </>
  );
}
