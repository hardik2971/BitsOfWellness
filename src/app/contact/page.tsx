import type { Metadata } from "next";
import { site } from "@/lib/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { sendContactMessage } from "@/app/actions";
import { ActionForm } from "@/components/tools/ActionForm";
import { fieldClass, labelClass } from "@/components/tools/fields";
import { PageHero } from "@/components/sections/Common";
import { LinkButton } from "@/components/ui/Button";
import { Phone, WhatsApp } from "@/components/ui/Icons";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Contact Us",
  description: `Talk to ${site.name}: call, WhatsApp or send us a message about diet plans, your membership, orders or anything else.`,
  path: "/contact",
  keywords: ["contact Bites Of Wellness", "diet plan help", "nutritionist contact"],
});

const ways = [
  { title: "Call us", text: "Mon–Sat, 9 am to 7 pm", href: site.phoneHref, label: site.phone, icon: Phone },
  { title: "WhatsApp", text: "Usually replies within an hour", href: site.whatsappHref, label: "Chat on WhatsApp", icon: WhatsApp },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageHero
        title="We're here to help"
        intro="Questions about a plan, your membership, an order or the app? Call, WhatsApp or write to us — a real person replies."
      />

      <section aria-labelledby="contact-form-title" className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="display-md text-ink">Reach us directly</h2>
            <ul className="mt-8 grid gap-4">
              {ways.map(({ title, text, href, label, icon: I }) => (
                <li key={title} className="flex items-start gap-4 rounded-3xl bg-cream p-5">
                  <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-ink">
                    <I className="size-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{title}</p>
                    <p className="text-sm text-muted">{text}</p>
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="mt-1 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700"
                    >
                      {label}
                    </a>
                  </div>
                </li>
              ))}
              <li className="rounded-3xl bg-cream p-5">
                <p className="font-semibold text-ink">Email</p>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700">
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-8 text-[15px] leading-7 text-muted">
              Want to start a plan? A free consultation is the quickest way in.
            </p>
            <LinkButton href="/consultation" variant="outline" className="mt-4">
              Book a free consultation
            </LinkButton>
          </div>

          <div className="rounded-[var(--radius-photo)] bg-white p-6 shadow-card ring-1 ring-line sm:p-10">
            <h2 id="contact-form-title" className="display-sm text-ink">
              Send us a message
            </h2>
            <p className="mt-2 text-[15px] text-muted">Give a phone number or email so we can reply.</p>
            <div className="mt-6">
              <ActionForm
                action={sendContactMessage}
                submitLabel="Send message"
                successTitle="Message sent"
                successText="Thanks for writing. Our team will get back to you within one working day."
              >
                <div>
                  <label htmlFor="c-name" className={labelClass}>Your name</label>
                  <input id="c-name" name="name" required autoComplete="name" className={`${fieldClass} mt-2`} />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-phone" className={labelClass}>Mobile number</label>
                    <input id="c-phone" name="phone" type="tel" inputMode="numeric" maxLength={10} pattern="[6-9][0-9]{9}" autoComplete="tel-national" placeholder="10-digit number" className={`${fieldClass} mt-2`} />
                  </div>
                  <div>
                    <label htmlFor="c-email" className={labelClass}>Email</label>
                    <input id="c-email" name="email" type="email" autoComplete="email" className={`${fieldClass} mt-2`} />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-subject" className={labelClass}>Subject</label>
                  <select id="c-subject" name="subject" className={`${fieldClass} mt-2`} defaultValue="Diet plans">
                    <option>Diet plans</option>
                    <option>My membership</option>
                    <option>Marketplace order</option>
                    <option>App help</option>
                    <option>Partnerships</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-message" className={labelClass}>Message</label>
                  <textarea id="c-message" name="message" required minLength={5} rows={5} className={`${fieldClass} mt-2 resize-y py-3`} />
                </div>
              </ActionForm>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
