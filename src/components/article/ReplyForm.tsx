"use client";

import { useId, useState, useTransition } from "react";
import { postComment } from "@/app/actions";
import { buttonClass } from "@/components/ui/Button";
import { fieldClass, hintClass, labelClass } from "@/components/tools/fields";

/** Blog / story comment form. Comments wait in the admin panel (Engagement → Blog Comments) until approved. */
export function ReplyForm({ slug }: { slug: string }) {
  const id = useId();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const check = "size-5 shrink-0 rounded accent-ink";

  return (
    <section aria-labelledby={`${id}-t`} className="not-prose mt-14 rounded-[var(--radius-photo)] bg-cream p-6 sm:p-9">
      <h2 id={`${id}-t`} className="display-sm text-ink">
        Leave a reply
      </h2>
      <p className="mt-2 text-[15px] leading-6 text-muted">
        Questions and tips are welcome. Your email stays private and comments appear after a quick check by our team.
      </p>
      <form
        className="mt-6 grid gap-5 text-[15px] sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const data = new FormData(form);
          setError(null);
          start(async () => {
            const res = await postComment(data);
            if (res.ok) {
              setSent(true);
              form.reset();
            } else setError(res.error);
          });
        }}
      >
        <input type="hidden" name="slug" value={slug} />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <div>
          <label htmlFor={`${id}-n`} className={labelClass}>Name</label>
          <input id={`${id}-n`} name="name" required autoComplete="name" className={`${fieldClass} mt-2`} />
        </div>
        <div>
          <label htmlFor={`${id}-e`} className={labelClass}>Email</label>
          <input id={`${id}-e`} name="email" type="email" required autoComplete="email" aria-describedby={`${id}-eh`} className={`${fieldClass} mt-2`} />
          <p id={`${id}-eh`} className={hintClass}>Never shown on the page.</p>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-c`} className={labelClass}>Comment</label>
          <textarea
            id={`${id}-c`}
            name="comment"
            required
            rows={5}
            className={`${fieldClass} mt-2 resize-y py-3 leading-7`}
          />
        </div>
        <div className="space-y-1 sm:col-span-2">
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-ink-2">
            <input type="checkbox" name="notify-posts" className={check} />
            Email me when a new article is published
          </label>
        </div>
        <div className="sm:col-span-2">
          <button type="submit" disabled={pending} className={buttonClass("dark", "md", "disabled:opacity-60")}>
            {pending ? "Posting…" : "Post comment"}
          </button>
          <p role="status" aria-live="polite" className={sent || error ? "mt-4 font-medium text-leaf-700" : "sr-only"}>
            {sent ? "Thanks, your comment is posted. It will appear here once our team has checked it." : error ?? ""}
          </p>
        </div>
      </form>
    </section>
  );
}
