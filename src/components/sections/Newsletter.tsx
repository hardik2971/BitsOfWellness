"use client";

import { useId, useState } from "react";

/** Weekly recipe email sign-up. Wire the submit handler to your email provider. */
export function Newsletter() {
  const [done, setDone] = useState(false);
  const id = useId();

  return (
    <div className="rounded-[var(--radius-photo)] bg-leaf-200 p-6 text-ink sm:p-8">
      <h3 className="display-sm">One recipe a week, straight from our coaches</h3>
      <p className="mt-2 text-[15px] leading-6 text-ink-2">High-protein Indian recipes and plate ideas. No spam, unsubscribe anytime.</p>
      <form
        className="mt-5"
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
          e.currentTarget.reset();
        }}
      >
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id={id}
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="min-h-12 w-full rounded-full border-2 border-transparent bg-white px-5 text-[15px] text-ink placeholder:text-muted focus:border-ink focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-ink px-7 text-[15px] font-semibold text-white hover:bg-leaf-900"
          >
            Subscribe
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm font-medium text-leaf-700">
          {done ? "Subscribed. Your first recipe arrives on Sunday." : ""}
        </p>
      </form>
    </div>
  );
}
