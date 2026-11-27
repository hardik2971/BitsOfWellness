import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { stats, type Plan, type Faq } from "@/lib/data";
import { Calendar, Check, ChevronDown, Cross, GoogleG, Facebook, Phone, Star, WhatsApp } from "@/components/ui/Icons";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Newsletter } from "./Newsletter";

/* ------------------------------------------------------------------ */
/* Page hero used by every inner page                                   */
/* ------------------------------------------------------------------ */

type PageHeroProps = {
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: { src: string; alt: string };
  actions?: React.ReactNode;
  tone?: "forest" | "leaf";
  id?: string;
  children?: React.ReactNode;
};

/**
 * forest — dark curry-leaf band (primary landing pages)
 * leaf   — pale leaf wash (utility / content pages)
 */
export function PageHero({ title, intro, image, actions, tone = "leaf", id = "page-title", children }: PageHeroProps) {
  const dark = tone === "forest";
  return (
    <section aria-labelledby={id} className={dark ? "relative overflow-hidden bg-ink text-white" : "bg-cream"}>
      {dark ? <div aria-hidden="true" className="absolute -left-40 top-1/3 size-[480px] rounded-full bg-leaf-700/40 blur-3xl" /> : null}
      <div className={`container-x relative grid items-center gap-10 py-14 md:py-20 ${image ? "lg:grid-cols-[1.1fr_1fr] lg:gap-16" : ""}`}>
        <div>
          <h1 id={id} className={`display-xl max-w-[15ch] ${dark ? "text-white" : "text-ink"}`}>
            {title}
          </h1>
          {intro ? <p className={`lead mt-6 max-w-xl ${dark ? "text-leaf-200" : "text-muted"}`}>{intro}</p> : null}
          {actions ? <div className="mt-9 flex flex-wrap gap-3">{actions}</div> : null}
          {children}
        </div>
        {image ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)] lg:aspect-[5/4]">
            <Image src={image.src} alt={image.alt} fill loading="eager" fetchPriority="low" quality={70} sizes="(min-width: 1024px) 560px, 92vw" className="object-cover" />
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact block + newsletter (closes every inner page)                 */
/* ------------------------------------------------------------------ */

export function ContactCta() {
  const options = [
    { title: "WhatsApp a coach", text: "Replies within an hour, 8 am to 10 pm", href: site.whatsappHref, Icon: WhatsApp, external: true },
    { title: `Call ${site.phone}`, text: "Speak to a nutrition counsellor now", href: site.phoneHref, Icon: Phone },
    { title: "Book a free consultation", text: "Pick a 20-minute slot that suits you", href: "/pricing#book", Icon: Calendar },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto grid max-w-[1240px] gap-12 overflow-hidden rounded-[2.5rem] bg-ink px-6 py-12 text-white sm:px-12 sm:py-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 id="contact-title" className="display-lg max-w-[13ch] text-white">
            Talk to a coach today
          </h2>
          <p className="lead mt-5 max-w-md text-leaf-200">
            No sales pitch. Tell us what you&apos;re struggling with and we&apos;ll tell you honestly if we can help.
          </p>
          <ul className="mt-10 divide-y divide-white/15 border-y border-white/15">
            {options.map(({ title, text, href, Icon, external }) => (
              <li key={title}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 py-5"
                >
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-300 group-hover:bg-brand-500 group-hover:text-ink">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-lg font-semibold text-white group-hover:text-brand-300">{title}</span>
                    <span className="block text-sm text-leaf-200">{text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-10">
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)] lg:block">
            <Image src="/images/coach-video-call.webp" alt="" fill quality={70} sizes="520px" className="object-cover" />
          </div>
          <Newsletter />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stats row                                                            */
/* ------------------------------------------------------------------ */

export function StatsRow({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" | "brand" }) {
  const label = tone === "dark" ? "text-leaf-200" : tone === "brand" ? "text-ink-2" : "text-muted";
  const value = tone === "dark" ? "text-white" : tone === "brand" ? "text-brand-600" : "text-ink";
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 ${className}`}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse">
          <dt className={`mt-1 text-sm ${label}`}>{s.label}</dt>
          <dd className={`display-md ${value}`}>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* Trust strip (no third-party press logos — add your own if you have them) */
/* ------------------------------------------------------------------ */

export function TrustStrip({ title }: { title?: string }) {
  const items = ["Certified nutritionists", "Doctor-reviewed plans", "Home-cooked Indian meals", "Supplements optional", "Your data stays private"];
  return (
    <div>
      {title ? <p className="display-sm max-w-3xl text-ink">{title}</p> : null}
      <ul className="mt-6 flex flex-wrap gap-3 text-[15px] text-ink-2">
        {items.map((i) => (
          <li key={i} className="flex items-center gap-2 rounded-full bg-leaf-100 px-4 py-2">
            <Check className="size-4 text-leaf-700" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ratings                                                              */
/* ------------------------------------------------------------------ */

export function Ratings({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-6 ${className}`}>
      <div className="flex items-center gap-2">
        <GoogleG className="size-8" />
        <div className="text-sm leading-tight">
          <p className="flex items-center gap-1 font-semibold">4.9 <Star className="size-3.5 text-brand-600" /></p>
          <p className="text-xs text-muted">Google rating</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Facebook className="size-8 text-[#1877F2]" />
        <div className="text-sm leading-tight">
          <p className="flex items-center gap-1 font-semibold">5.0 <Star className="size-3.5 text-brand-600" /></p>
          <p className="text-xs text-muted">Facebook rating</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Plans / pricing cards                                               */
/* ------------------------------------------------------------------ */

const planNotes: Record<number, string> = {
  3: "For a first 5–7 kg and new habits",
  6: "For 8–15 kg or a lifestyle condition",
  9: "For bigger goals with long-term support",
  12: "For PCOS, diabetes or thyroid management",
};

export function PlanCards({ plans }: { plans: Plan[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {plans.map((plan) => {
        const hot = plan.recommended;
        return (
          <li
            key={plan.months}
            className={`relative flex flex-col rounded-3xl p-6 ${hot ? "bg-ink text-white shadow-card lg:-my-4 lg:py-10" : "border border-line bg-white"}`}
          >
            {hot ? (
              <p className="absolute right-5 top-5 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-ink">Most chosen</p>
            ) : null}
            <h3 className={`display-md ${hot ? "text-white" : "text-ink"}`}>{plan.months} months</h3>
            <p className={`mt-2 text-sm ${hot ? "text-leaf-200" : "text-muted"}`}>{planNotes[plan.months]}</p>
            <LinkButton
              href="/pricing#book"
              variant={hot ? "haldi" : "mint"}
              size="sm"
              className="mt-6 w-full !shadow-none"
              aria-label={`Book a free consultation for the ${plan.months} month plan`}
            >
              Book a free consultation
            </LinkButton>
            <ul className="mt-7 space-y-3 text-[14px] leading-5">
              {plan.features.map((f) => (
                <li
                  key={f.label}
                  className={`flex gap-2.5 ${f.included ? (hot ? "text-white" : "text-ink-2") : hot ? "text-leaf-200 line-through decoration-leaf-200/50" : "text-muted line-through decoration-muted/40"}`}
                >
                  {f.included ? (
                    <Check className={`mt-0.5 size-4 shrink-0 ${hot ? "text-brand-300" : "text-leaf-700"}`} />
                  ) : (
                    <Cross className="mt-0.5 size-4 shrink-0" />
                  )}
                  <span>
                    {f.label}
                    {!f.included ? <span className="sr-only"> (not included)</span> : null}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ accordion (native <details>, zero JS)                            */
/* ------------------------------------------------------------------ */

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <p className="pb-6 pr-10 text-[16px] leading-7 text-ink-2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({ faqs, title = "Questions people ask first", viewAll = true }: { faqs: Faq[]; title?: string; viewAll?: boolean }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 sm:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 id="faq-title" className="display-lg max-w-[11ch] text-ink">
            {title}
          </h2>
          {viewAll ? (
            <Link href="/pricing#faq" className="mt-6 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700">
              See every question
            </Link>
          ) : null}
        </div>
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Small helpers                                                        */
/* ------------------------------------------------------------------ */

export function BulletList({ items, className = "", tone = "light" }: { items: string[]; className?: string; tone?: "light" | "dark" }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((i) => (
        <li key={i} className={`flex gap-3 text-[16px] leading-7 ${tone === "dark" ? "text-leaf-100" : "text-ink-2"}`}>
          <span
            aria-hidden="true"
            className={`mt-1.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full ${tone === "dark" ? "bg-brand-500 text-ink" : "bg-leaf-200 text-leaf-700"}`}
          >
            <Check className="size-3.5" />
          </span>
          {i}
        </li>
      ))}
    </ul>
  );
}

export function ReadMore({ href, label, text = "Read the story" }: { href: string; label: string; text?: string }) {
  return (
    <Link href={href} className="inline-flex min-h-10 items-center text-[15px] font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700">
      {text}
      <span className="sr-only">: {label}</span>
    </Link>
  );
}

export { SectionHeading };
