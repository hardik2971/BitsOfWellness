"use client";

import { useId, useRef, useState, useTransition } from "react";
import { startPlanPayment, type SpinCodeResult } from "@/app/actions";
import { buttonClass } from "@/components/ui/Button";
import { errorClass, fieldClass, labelClass } from "./fields";
import { SpinCode } from "./SpinCode";

/** Name, mobile and email, then off to Razorpay. The admin confirms the payment and starts the plan. */
export function PlanCheckout({ planId, price }: { planId: number; price: number }) {
  const id = useId();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const [applied, setApplied] = useState<SpinCodeResult | null>(null);
  const phone = useRef<HTMLInputElement>(null);
  const toPay = applied?.amount ?? price;

  return (
    <form
      action={(form) => {
        setError(null);
        form.set("planId", String(planId));
        if (applied) form.set("code", applied.code);
        start(async () => {
          const res = await startPlanPayment(form);
          if (res.ok && res.data) window.location.href = res.data.payUrl;
          else if (!res.ok) setError(res.error);
        });
      }}
      className="grid gap-5"
    >
      <div>
        <label htmlFor={`${id}-n`} className={labelClass}>Your name</label>
        <input id={`${id}-n`} name="name" required autoComplete="name" className={`${fieldClass} mt-2`} />
      </div>
      <div>
        <label htmlFor={`${id}-p`} className={labelClass}>Mobile number</label>
        <div className="mt-2 flex gap-2">
          <span aria-hidden="true" className="inline-flex min-h-12 shrink-0 items-center rounded-2xl border border-line bg-leaf-100 px-4 text-base font-medium text-ink">
            +91
          </span>
          <input
            ref={phone}
            id={`${id}-p`}
            name="phone"
            onChange={() => setApplied(null)} // the code belongs to one mobile number
            type="tel"
            inputMode="numeric"
            required
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            autoComplete="tel-national"
            placeholder="98765 43210"
            className={fieldClass}
          />
        </div>
        <p className="mt-2 text-sm text-muted">Use the number you&apos;ll sign in to the app with. Your plan is linked to it.</p>
      </div>
      <div>
        <label htmlFor={`${id}-e`} className={labelClass}>
          Email <span className="font-normal text-muted">(for your invoice)</span>
        </label>
        <input id={`${id}-e`} name="email" type="email" autoComplete="email" placeholder="name@example.com" className={`${fieldClass} mt-2`} />
      </div>
      <SpinCode applied={applied} onChange={setApplied} target={() => ({ phone: phone.current?.value ?? "", planId })} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error ? (
        <p role="alert" className={errorClass}>
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className={buttonClass("haldi", "lg", "w-full !shadow-none disabled:opacity-60")}>
        {pending ? "Taking you to payment…" : `Pay ₹${toPay.toLocaleString("en-IN")} securely`}
      </button>
      <p className="text-center text-sm leading-6 text-muted">UPI, cards, net banking and wallets via Razorpay. You&apos;ll come back here when it&apos;s done.</p>
    </form>
  );
}
