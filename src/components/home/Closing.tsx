import Image from "next/image";
import Link from "next/link";
import { formatDate, posts, type Faq } from "@/lib/data";
import { site } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { ChevronDown, WhatsApp } from "@/components/ui/Icons";

export function Journal() {
  const [feature, ...rest] = posts;
  return (
    <section aria-labelledby="journal-title" className="bg-cream py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="journal-title" className="display-lg max-w-[12ch] text-ink">
            Read before you eat
          </h2>
          <Link href="/blog" className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700">
            All articles
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <article className="group">
            <Link href={`/blog/${feature.slug}`} className="block">
              <span className="relative block aspect-[16/10] overflow-hidden rounded-[var(--radius-photo)]">
                <Image src={feature.image} alt="" fill quality={70} sizes="(min-width: 1024px) 680px, 92vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
              </span>
              <span className="mt-5 block text-sm text-muted">
                {feature.category}, {feature.readMins} min read
              </span>
              <h3 className="display-sm mt-2 max-w-xl text-ink group-hover:text-brand-700">{feature.title}</h3>
              <p className="mt-3 max-w-xl text-[16px] leading-7 text-ink-2">{feature.excerpt}</p>
            </Link>
          </article>

          <ul className="flex flex-col divide-y divide-line">
            {rest.slice(0, 4).map((p) => (
              <li key={p.slug} className="py-5 first:pt-0">
                <Link href={`/blog/${p.slug}`} className="group grid grid-cols-[96px_1fr] items-center gap-5">
                  <span className="relative block aspect-square overflow-hidden rounded-2xl">
                    <Image src={p.image} alt="" fill quality={70} sizes="96px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">
                      {p.category}, <time dateTime={p.date}>{formatDate(p.date)}</time>
                    </span>
                    <span className="mt-1 block text-lg font-semibold leading-snug text-ink group-hover:text-brand-700">{p.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function HomeFaq({ faqs }: { faqs: Faq[] }) {
  return (
    <section aria-labelledby="faq-title" className="py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 id="faq-title" className="display-lg max-w-[10ch] text-ink">
            Questions people ask first
          </h2>
          <p className="lead mt-5 max-w-sm text-muted">
            Still unsure? Message a coach on WhatsApp, it&apos;s free.
          </p>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-leaf-700"
          >
            <WhatsApp className="size-5 text-[#128C3E]" />
            Chat with a coach
          </a>
        </div>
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
      </div>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section aria-labelledby="closing-title" className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 overflow-hidden rounded-[2.5rem] bg-brand-500 px-7 py-14 sm:px-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 id="closing-title" className="display-lg max-w-[14ch] text-white">
            Your first consultation is on us
          </h2>
          <p className="lead mt-5 max-w-lg text-white">
            20 minutes with a certified coach. Bring your reports and your questions, leave with a clear next step.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/pricing#book" variant="dark" size="lg">
              Book a free consultation
            </LinkButton>
            <a
              href={site.phoneHref}
              className="inline-flex min-h-14 items-center rounded-full px-6 font-semibold text-ink underline decoration-2 underline-offset-4"
            >
              Or call {site.phone}
            </a>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-full border-[10px] border-white/40">
          <Image src="/images/green-smoothie.webp" alt="Two glasses of green smoothie with fresh ingredients" fill quality={70} sizes="340px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
