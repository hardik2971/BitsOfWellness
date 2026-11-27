import Link from "next/link";
import type { ReactNode } from "react";
import { formatDate } from "@/lib/data";
import { site } from "@/lib/site";
import { ArrowLeft } from "@/components/ui/Icons";
import { Avatar } from "@/components/ui/Photo";
import { LinkButton } from "@/components/ui/Button";
import { ReplyForm } from "./ReplyForm";

export type ApprovedComment = { id: number; name: string; body: string; createdAt: string };

export type ArticleSection = { heading: string; body: string[]; list?: string[] };

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

type Props = {
  backHref: string;
  backLabel: string;
  title: string;
  date: string;
  tags?: string[];
  cover: ReactNode;
  author: { name: string; role: string };
  reviewer?: { name: string; role: string };
  readMins: number;
  intro?: string[];
  sections: ArticleSection[];
  quote?: string;
  children?: ReactNode;
  /** Comment thread key (stored with each comment in the admin panel) and its approved comments. */
  discussion: { slug: string; comments: ApprovedComment[] };
};

export function ArticleLayout({ backHref, backLabel, title, date, tags, cover, author, reviewer, readMins, intro, sections, quote, children, discussion }: Props) {
  return (
    <article>
      <header className="bg-cream pb-12 pt-6">
        <div className="container-x">
          <Link href={backHref} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-ink-2 hover:text-ink">
            <ArrowLeft className="size-4" /> {backLabel}
          </Link>
          <div className="mt-6 max-w-4xl">
            {tags?.length ? (
              <ul className="flex flex-wrap gap-2">
                {tags.map((t) => (
                  <li key={t} className="rounded-full bg-leaf-200 px-3 py-1 text-sm font-medium text-ink">
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
            <h1 className="display-lg mt-5 text-ink">{title}</h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-[15px]">
              <p className="flex items-center gap-3">
                <Avatar name={author.name} className="size-11 text-sm" />
                <span>
                  <span className="block font-semibold text-ink">{author.name}</span>
                  <span className="block text-sm text-muted">{author.role}</span>
                </span>
              </p>
              {reviewer ? (
                <p className="flex items-center gap-3">
                  <Avatar name={reviewer.name} className="size-11 text-sm" />
                  <span>
                    <span className="block font-semibold text-ink">Reviewed by {reviewer.name}</span>
                    <span className="block text-sm text-muted">{reviewer.role}</span>
                  </span>
                </p>
              ) : null}
              <p className="text-sm text-muted">
                Updated <time dateTime={date}>{formatDate(date)}</time>, {readMins} min read
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container-x -mt-2 pt-10">
        <div className="overflow-hidden rounded-[var(--radius-photo)]">{cover}</div>
      </div>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-[240px_1fr]">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[15px] font-bold text-ink">On this page</h2>
          <ol className="mt-4 space-y-1 border-l-2 border-line text-[15px]">
            {sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${slugify(s.heading)}`} className="-ml-0.5 block border-l-2 border-transparent py-1.5 pl-4 text-muted hover:border-leaf-600 hover:text-ink">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="prose-article max-w-[68ch]">
          {intro?.map((p) => (
            <p key={p} className="!text-xl !leading-8 text-ink">
              {p}
            </p>
          ))}
          {sections.map((s) => (
            <section key={s.heading} aria-labelledby={slugify(s.heading)}>
              <h2 id={slugify(s.heading)}>{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.list ? (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          {quote ? <blockquote>&ldquo;{quote}&rdquo;</blockquote> : null}

          {children}

          <aside aria-label="Book a consultation" className="not-prose my-12 rounded-[var(--radius-photo)] bg-ink p-7 text-white sm:p-9">
            <p className="display-sm text-white">Want a plan built around your food?</p>
            <p className="mt-2 max-w-md text-leaf-200">
              A certified coach will look at your routine and reports on a free 20-minute call.
            </p>
            <LinkButton href="/pricing#book" variant="haldi" className="mt-6 no-underline">
              Book a free consultation
            </LinkButton>
          </aside>

          <h2>A note on safety</h2>
          <p>
            This article is general information to help you make better food choices. It isn&apos;t medical advice. If
            you have a health condition or take medication, talk to your doctor before changing your diet. Questions for
            our team? <Link href="/pricing#book">Speak to a {site.name} coach</Link>.
          </p>

          {discussion.comments.length ? (
            <section aria-labelledby="comments-title" className="not-prose mt-14">
              <h2 id="comments-title" className="display-sm text-ink">
                {discussion.comments.length} {discussion.comments.length === 1 ? "comment" : "comments"}
              </h2>
              <ol className="mt-6 space-y-5">
                {discussion.comments.map((c) => (
                  <li key={c.id} className="rounded-2xl border border-line p-5">
                    <p className="font-semibold text-ink">
                      {c.name} <span className="ml-2 text-sm font-normal text-muted">{formatDate(c.createdAt.slice(0, 10))}</span>
                    </p>
                    <p className="mt-2 whitespace-pre-line text-[15px] leading-7 text-ink-2">{c.body}</p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <ReplyForm slug={discussion.slug} />
        </div>
      </div>
    </article>
  );
}
