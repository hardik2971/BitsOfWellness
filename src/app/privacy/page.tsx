import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal and health information, and the rights you have under India's Digital Personal Data Protection Act, 2023.`,
  path: "/privacy",
});

const UPDATED = "2026-10-02";

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        {site.legalName} (&ldquo;{site.name}&rdquo;, &ldquo;we&rdquo;) runs this website, our app and our coaching
        plans. We decide how your personal data is used, so under India&apos;s Digital Personal Data Protection Act, 2023
        (DPDP Act) we are the &ldquo;data fiduciary&rdquo;. This policy explains what we collect, why, and the choices you
        have.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <ul>
          <li>
            <strong>Contact details:</strong> name, mobile number, email and city, when you book a consultation, subscribe
            or comment.
          </li>
          <li>
            <strong>Health and lifestyle information:</strong> age, gender, height, weight, measurements, medical
            conditions, medication, reports you share, food preferences, activity and sleep. We collect this only for
            members and people who book a consultation.
          </li>
          <li>
            <strong>Plan and app activity:</strong> meal logs, progress photos you choose to upload, messages with your
            coach and session notes.
          </li>
          <li>
            <strong>Payment records:</strong> what you bought and when. Card and UPI details are handled by our payment
            partner. We don&apos;t see or store them.
          </li>
          <li>
            <strong>Technical data:</strong> device and browser type, pages visited and approximate location, from cookies
            and similar tools.
          </li>
        </ul>
        <p>
          The BMI and macro calculators on this site work entirely in your browser. What you type there is not sent to us.
        </p>
      </>
    ),
  },
  {
    id: "why",
    title: "Why we use it",
    body: (
      <ul>
        <li>To call you back about your consultation and recommend a suitable plan.</li>
        <li>To build, update and track your personal diet and fitness plan.</li>
        <li>To let your coach, and a doctor if your plan includes one, review your reports and progress.</li>
        <li>To process payments, send receipts and give customer support.</li>
        <li>To send recipes and offers, only if you have agreed. You can unsubscribe at any time.</li>
        <li>To keep the Service secure, fix problems and understand which pages are useful.</li>
        <li>To meet legal, tax and accounting requirements.</li>
      </ul>
    ),
  },
  {
    id: "consent",
    title: "Your consent",
    body: (
      <p>
        We use your personal data based on the consent you give when you book, buy a plan or sign up, and for the
        legitimate uses the DPDP Act allows, such as meeting legal obligations. Health information is used only to
        provide your plan. You can withdraw consent at any time by writing to us. We will then stop using your data,
        though we may no longer be able to provide your plan.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We never sell your personal data. We share it only with:</p>
        <ul>
          <li>Your assigned coach, trainer and, where your plan includes one, a doctor.</li>
          <li>
            Service providers who work for us under contract: hosting, the app platform, payments, messaging (WhatsApp and
            SMS) and email. They may use it only to provide their service to us.
          </li>
          <li>Authorities, when the law requires it.</li>
        </ul>
        <p>
          Member stories, photos and quotes are published only with the member&apos;s written permission, and can be
          removed on request.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    body: (
      <p>
        We use essential cookies to make the site work, and analytics cookies to see how pages are used so we can improve
        them. You can block or delete cookies in your browser settings. The site still works without analytics cookies.
        Our Instagram section shows posts from our own account and does not track you on our site.
      </p>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        Data is encrypted in transit and stored with providers that follow recognised security standards. Only staff who
        need it for your plan can see your health information. If a personal data breach happens, we will inform you and
        the Data Protection Board of India as the DPDP Act requires.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep member records while your plan is active and for up to 3 years after it ends, so we can support you if you
        return. We then delete or anonymise it, unless the law requires us to keep it longer (for example tax records).
        Consultation enquiries that don&apos;t become plans are deleted after 12 months.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the DPDP Act you can:</p>
        <ul>
          <li>Ask what personal data we hold about you and how it is used.</li>
          <li>Ask us to correct, complete or update it.</li>
          <li>Ask us to delete it, when it is no longer needed for the purpose you gave it.</li>
          <li>Withdraw consent, including for marketing messages.</li>
          <li>Nominate someone to exercise these rights for you if you die or become unable to.</li>
          <li>Complain to us, and then to the Data Protection Board of India if you aren&apos;t satisfied.</li>
        </ul>
        <p>
          To use any of these rights, email <a href={`mailto:${site.email}`}>{site.email}</a>. We reply within 30 days.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        The Service is for adults. We don&apos;t knowingly collect data from anyone under 18 without verifiable consent from
        a parent or guardian. If you think a child has given us their data, contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "grievance",
    title: "Grievance officer",
    body: (
      <p>
        For privacy questions or complaints, contact our Grievance Officer at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}. We aim to resolve complaints within 30 days.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy. The date at the top shows the latest version. If we make a significant change to how we
        use your health data, we will tell you before it applies. See also our <Link href="/terms">Terms and Conditions</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy" }])} />
      <LegalPage
        title="Privacy policy"
        intro="Your health information is personal. Here is exactly what we collect, why we need it, who sees it and how you stay in control."
        updated={UPDATED}
        sections={sections}
        other={{ href: "/terms", label: "Terms and Conditions" }}
      />
    </>
  );
}
