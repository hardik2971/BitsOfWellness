import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

export type LegalSection = { id: string; title: string; body: ReactNode };

type Props = {
  title: string;
  intro: ReactNode;
  updated: string; // ISO date
  sections: LegalSection[];
  other: { href: string; label: string };
};

/** Shared layout for the Terms and Privacy pages: header, sticky contents list, readable body. */
export function LegalPage({ title, intro, updated, sections, other }: Props) {
  const date = new Date(updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <article>
      <header className="bg-cream">
        <div className="container-x py-14 md:py-20">
          <h1 className="display-xl max-w-[14ch] text-ink">{title}</h1>
          <p className="lead mt-6 max-w-2xl text-muted">{intro}</p>
          <p className="mt-6 text-sm text-muted">
            Last updated <time dateTime={updated}>{date}</time>
          </p>
        </div>
      </header>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-[240px_1fr] lg:py-20">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[15px] font-bold text-ink">On this page</h2>
          <ol className="mt-4 space-y-1 border-l-2 border-line text-[15px]">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-0.5 block border-l-2 border-transparent py-1.5 pl-4 text-muted hover:border-leaf-600 hover:text-ink">
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">
            See also:{" "}
            <Link href={other.href} className="font-semibold text-ink underline underline-offset-2 hover:text-brand-700">
              {other.label}
            </Link>
          </p>
        </nav>

        <div className="prose-article max-w-[70ch]">
          {sections.map((s, i) => (
            <section key={s.id} aria-labelledby={s.id} className="scroll-mt-28">
              <h2 id={s.id}>
                {i + 1}. {s.title}
              </h2>
              {s.body}
            </section>
          ))}

          <aside className="not-prose mt-12 rounded-[var(--radius-photo)] bg-leaf-100 p-6 sm:p-8">
            <h2 className="display-sm text-ink">Questions about this page?</h2>
            <p className="mt-2 text-[16px] leading-7 text-ink-2">
              Write to us at{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-2">
                {site.email}
              </a>{" "}
              or call{" "}
              <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-2">
                {site.phone}
              </a>
              . We reply within 2 working days.
            </p>
          </aside>
        </div>
      </div>
    </article>
  );
}
