"use client";

import { useId, useState, useTransition } from "react";
import { checkSpinCode, type SpinCodeInput, type SpinCodeResult } from "@/app/actions";
import { errorClass, fieldClass, labelClass } from "./fields";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/**
 * "Have a Spin & Win code?" box. `target` reads what is being bought (and the buyer's mobile
 * number, which the code is tied to) at the moment Apply is pressed. The server checks the code
 * again when the order is placed or the payment starts.
 */
export function SpinCode({
  applied,
  onChange,
  target,
}: {
  applied: SpinCodeResult | null;
  onChange: (r: SpinCodeResult | null) => void;
  target: () => Omit<SpinCodeInput, "code">;
}) {
  const id = useId();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  if (applied) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-leaf-100 px-4 py-3" role="status">
        <span className="text-[15px] text-ink">
          <strong>{applied.label}</strong> applied
          {applied.discount ? `: you save ${inr(applied.discount)}` : ". Our team adds your gift."}
        </span>
        <button type="button" onClick={() => onChange(null)} className="min-h-11 px-2 text-sm font-semibold text-muted hover:text-ink">
          Remove
        </button>
      </div>
    );
  }

  const apply = () => {
    setError(null);
    start(async () => {
      const res = await checkSpinCode({ ...target(), code });
      if (res.ok && res.data) onChange(res.data);
      else if (!res.ok) setError(res.error);
    });
  };

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        Spin &amp; Win code <span className="font-normal text-muted">(optional)</span>
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id={id}
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault(); // apply the code instead of sending the whole form
            if (code.trim() && !pending) apply();
          }}
          placeholder="BITES-7KQ4XM"
          maxLength={40}
          autoComplete="off"
          aria-describedby={error ? `${id}-e` : undefined}
          className={fieldClass}
        />
        <button
          type="button"
          onClick={apply}
          disabled={pending || !code.trim()}
          className="inline-flex min-h-12 shrink-0 items-center rounded-2xl bg-ink px-5 text-[15px] font-semibold text-white hover:bg-leaf-900 disabled:opacity-50"
        >
          {pending ? "Checking…" : "Apply"}
        </button>
      </div>
      {error ? (
        <p id={`${id}-e`} role="alert" className={errorClass}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
