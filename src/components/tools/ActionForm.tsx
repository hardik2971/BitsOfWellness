"use client";

import { useState, useTransition, type ReactNode } from "react";
import type { ActionResult } from "@/app/actions";
import { buttonClass } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { errorClass } from "./fields";

/**
 * Wraps plain inputs (passed as children) and posts them to a server action.
 * Includes the hidden "website" honeypot every action checks for bots.
 */
export function ActionForm({
  action,
  submitLabel,
  pendingLabel = "Sending…",
  successTitle,
  successText,
  children,
}: {
  action: (form: FormData) => Promise<ActionResult>;
  submitLabel: string;
  pendingLabel?: string;
  successTitle: string;
  successText: string;
  children: ReactNode;
}) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div role="status" className="text-center">
        <span aria-hidden="true" className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-leaf-600 text-white">
          <Check className="size-7" />
        </span>
        <h3 className="display-sm mt-5 text-ink">{successTitle}</h3>
        <p className="mx-auto mt-3 max-w-sm text-[16px] leading-7 text-muted">{successText}</p>
      </div>
    );
  }

  return (
    <form
      action={(form) => {
        setError(null);
        start(async () => {
          const res = await action(form);
          if (res.ok) setDone(true);
          else setError(res.error);
        });
      }}
      className="grid gap-5"
    >
      {children}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error ? (
        <p role="alert" className={errorClass}>
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className={buttonClass("haldi", "lg", "w-full !shadow-none disabled:opacity-60")}>
        {pending ? pendingLabel : submitLabel}
      </button>
    </form>
  );
}
