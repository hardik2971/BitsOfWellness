import type { Metadata } from "next";
import { site } from "@/lib/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { applyAsCoach } from "@/app/actions";
import { ActionForm } from "@/components/tools/ActionForm";
import { fieldClass, labelClass } from "@/components/tools/fields";
import { BulletList, PageHero } from "@/components/sections/Common";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Join as a Coach – Dietitian & Nutritionist Jobs",
  description: `Work remotely as a dietitian, nutritionist or fitness coach with ${site.name}. Apply online and our team will get in touch.`,
  path: "/join-as-coach",
  keywords: ["dietitian jobs", "nutritionist jobs remote", "health coach jobs India", "work from home dietitian"],
});

const perks = [
  "Work from home with flexible hours",
  "A steady flow of clients — we handle marketing and sales",
  "Ready-made recipes, plan templates and app tools",
  "Doctors on the team for medical cases",
  "Training and regular case reviews",
];

const field = (id: string, label: string, props: Record<string, unknown> = {}) => (
  <div>
    <label htmlFor={id} className={labelClass}>
      {label}
    </label>
    <input id={id} className={`${fieldClass} mt-2`} {...props} />
  </div>
);

export default function JoinAsCoachPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Join as a coach", path: "/join-as-coach" }])} />
      <PageHero
        title="Coach with us"
        intro="We're looking for certified dietitians, nutritionists and fitness coaches who believe in home food and habits that last."
      />
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="display-md text-ink">Why coaches join</h2>
            <BulletList items={perks} className="mt-6" />
            <h2 className="display-md mt-12 text-ink">Who we look for</h2>
            <BulletList
              className="mt-6"
              items={[
                "B.Sc / M.Sc in Nutrition, Dietetics or Food Science, or a recognised fitness certification",
                "Comfortable coaching on WhatsApp and calls in English or Hindi",
                "Experience with weight loss, PCOS, diabetes or thyroid is a plus",
              ]}
            />
          </div>
          <div className="rounded-[var(--radius-photo)] bg-white p-6 shadow-card ring-1 ring-line sm:p-10">
            <h2 className="display-sm text-ink">Apply now</h2>
            <div className="mt-6">
              <ActionForm
                action={applyAsCoach}
                submitLabel="Send application"
                successTitle="Application received"
                successText="Thank you. Our team reviews every application and will call you if your profile fits an opening."
              >
                {field("j-name", "Full name", { name: "name", required: true, autoComplete: "name" })}
                <div className="grid gap-5 sm:grid-cols-2">
                  {field("j-phone", "Mobile number", { name: "phone", type: "tel", inputMode: "numeric", required: true, maxLength: 10, pattern: "[6-9][0-9]{9}", autoComplete: "tel-national" })}
                  {field("j-email", "Email", { name: "email", type: "email", autoComplete: "email" })}
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  {field("j-qual", "Highest qualification", { name: "qualification", required: true, placeholder: "M.Sc. Food & Nutrition" })}
                  {field("j-exp", "Years of experience", { name: "experience", type: "number", min: 0, max: 60, inputMode: "numeric" })}
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  {field("j-city", "City", { name: "city", autoComplete: "address-level2" })}
                  {field("j-spec", "Speciality", { name: "specialization", placeholder: "Weight loss, PCOS, sports…" })}
                </div>
                <div>
                  <label htmlFor="j-msg" className={labelClass}>
                    Tell us about yourself
                  </label>
                  <textarea id="j-msg" name="message" rows={4} className={`${fieldClass} mt-2 resize-y py-3`} />
                </div>
              </ActionForm>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
