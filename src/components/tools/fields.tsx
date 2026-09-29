"use client";

import type { ComponentProps, KeyboardEvent, ReactNode } from "react";
import { ChevronDown } from "@/components/ui/Icons";

/** Text / number input. 16px text so iOS doesn't zoom on focus. */
export const fieldClass =
  "min-h-12 w-full min-w-0 rounded-2xl border border-line bg-white px-4 text-base text-ink placeholder:text-muted transition-colors hover:border-ink/40 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15 aria-[invalid=true]:border-brand-700 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

/** Native select, restyled. Use through <SelectField> so it gets its chevron. */
export const selectClass =
  "min-h-12 w-full min-w-0 cursor-pointer appearance-none rounded-2xl border border-line bg-white pl-4 pr-11 text-base text-ink transition-colors hover:border-ink/40 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15 aria-[invalid=true]:border-brand-700";

/** Visible field label. */
export const labelClass = "block text-[15px] font-semibold text-ink";

/** Helper / error text under a field. */
export const hintClass = "mt-2 text-sm leading-5 text-muted";
export const errorClass = "mt-2 text-sm font-medium leading-5 text-brand-700";

/** Input with a unit shown inside the right edge (e.g. "kg", "cm"). */
export function SuffixInput({ suffix, wrapperClassName = "", className = "", ...props }: ComponentProps<"input"> & { suffix: string; wrapperClassName?: string }) {
  return (
    <div className={`relative min-w-0 flex-1 ${wrapperClassName}`}>
      <input {...props} className={`${fieldClass} pr-12 ${className}`} />
      <span aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[15px] text-muted">
        {suffix}
      </span>
    </div>
  );
}

/** Select with a chevron. */
export function SelectField({ wrapperClassName = "", className = "", children, ...props }: ComponentProps<"select"> & { wrapperClassName?: string; children: ReactNode }) {
  return (
    <div className={`relative ${wrapperClassName}`}>
      <select {...props} className={`${selectClass} ${className}`}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-ink-2" />
    </div>
  );
}

/**
 * Segmented unit switch (e.g. Ft/In ↔ Cm) implemented as an ARIA radio group:
 * one tab stop, arrow keys move the selection.
 */
export function UnitToggle({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + options.length) % options.length;
    onChange(options[next].value);
    const buttons = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=radio]");
    buttons?.[next]?.focus();
  };

  return (
    <div role="radiogroup" aria-label={label} className="flex min-h-12 shrink-0 rounded-2xl bg-leaf-100 p-0.5 ring-1 ring-inset ring-line">
      {options.map((o, i) => {
        const on = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`min-h-11 min-w-12 rounded-[0.9rem] px-3 text-[15px] font-semibold transition-colors ${
              on ? "bg-white text-ink shadow-[0_1px_2px_rgb(18_59_18/0.12)]" : "text-ink-2 hover:text-ink"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
