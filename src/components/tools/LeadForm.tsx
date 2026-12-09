"use client";

import { useId, useState, useTransition, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { bookConsultation } from "@/app/actions";
import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { errorClass, fieldClass, labelClass } from "./fields";

type FieldName = "name" | "phone" | "city" | "age" | "gender" | "email";
type Errors = Partial<Record<FieldName, string>>;

const messages: Record<FieldName, string> = {
  name: "Enter your name so your coach knows who to ask for.",
  phone: "Enter your 10-digit mobile number, without +91 or spaces.",
  city: "Enter the city you live in, for example Pune.",
  age: "Enter your age in years, between 14 and 90.",
  gender: "Choose one of the options.",
  email: "Check your email address, for example name@example.com. Or leave it blank.",
};
const order: FieldName[] = ["name", "phone", "email", "city", "age", "gender"];

export type CallSlot = { id: number; startsAt: string };

const IST = { timeZone: "Asia/Kolkata" } as const;
const dayKey = (iso: string) => new Date(iso).toLocaleDateString("en-CA", IST);
const dayLabel = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { ...IST, weekday: "short", day: "numeric", month: "short" });
const timeLabel = (iso: string) => new Date(iso).toLocaleTimeString("en-IN", { ...IST, hour: "numeric", minute: "2-digit" });
const whenLabel = (iso: string) => `${new Date(iso).toLocaleDateString("en-IN", { ...IST, weekday: "long", day: "numeric", month: "long" })} at ${timeLabel(iso)}`;

/**
 * Consultation lead form. Saved as a CONSULTATION request in the admin panel, which also
 * creates a sales lead. When call slots are passed in, the visitor can pick a time too.
 */
export function LeadForm({ slots = [] }: { slots?: CallSlot[] }) {
  const id = useId();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [bookedAt, setBookedAt] = useState<string | null>(null);
  const [slotTaken, setSlotTaken] = useState(false);
  const days = [...new Map(slots.map((s) => [dayKey(s.startsAt), s.startsAt])).entries()];
  const [day, setDay] = useState(days[0]?.[0] ?? "");
  const [slotId, setSlotId] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const page = usePathname();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const next: Errors = {};
    let first: HTMLElement | null = null;
    for (const name of order) {
      const el = form.elements.namedItem(name);
      const input = el instanceof RadioNodeList ? (el[0] as HTMLInputElement) : (el as HTMLInputElement | null);
      if (input && !input.validity.valid) {
        next[name] = messages[name];
        first ??= input;
      }
    }
    setErrors(next);
    if (first) {
      first.focus();
      return;
    }
    const data = new FormData(form);
    data.set("page", page);
    if (slotId) data.set("slotId", slotId);
    const phone = String(data.get("phone") ?? "");
    setFailed(null);
    start(async () => {
      const res = await bookConsultation(data);
      if (res.ok) {
        setBookedAt(res.data?.slotAt ?? null);
        setSlotTaken(Boolean(res.data?.slotTaken));
        setSentTo(`+91 ${phone.slice(0, 5)} ${phone.slice(5)}`);
      }
      else setFailed(res.error);
    });
  };

  const describe = (name: FieldName, hint?: string) => {
    const ids = [hint, errors[name] ? `${id}-${name}-err` : undefined].filter(Boolean).join(" ");
    return { "aria-invalid": errors[name] ? (true as const) : undefined, "aria-describedby": ids || undefined };
  };
  const err = (name: FieldName) =>
    errors[name] ? (
      <p id={`${id}-${name}-err`} className={errorClass}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <div>
      <div role="status" aria-live="polite">
        {sentTo ? (
          <div className="rounded-[var(--radius-photo)] bg-leaf-100 p-6 sm:p-8">
            <span aria-hidden="true" className="inline-flex size-12 items-center justify-center rounded-full bg-leaf-600 text-white">
              <Check className="size-6" />
            </span>
            <p className="display-sm mt-5 text-ink">Your free consultation is booked</p>
            {bookedAt ? (
              <p className="mt-3 text-[16px] leading-7 text-ink-2">
                Your coach will call you on <strong className="font-semibold text-ink">{sentTo}</strong> on{" "}
                <strong className="font-semibold text-ink">{whenLabel(bookedAt)}</strong>. Keep your latest reports handy if you have any.
              </p>
            ) : (
              <p className="mt-3 text-[16px] leading-7 text-ink-2">
                {slotTaken ? "Someone booked that time just before you, so a" : "A"} coach will call you on{" "}
                <strong className="font-semibold text-ink">{sentTo}</strong> within 24 hours to fix a time that suits you. Keep
                your latest reports handy if you have any.
              </p>
            )}
          </div>
        ) : null}
      </div>

      {sentTo ? null : (
        <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-name`} className={labelClass}>Your name</label>
            <input id={`${id}-name`} name="name" required autoComplete="name" placeholder="Full name" className={`${fieldClass} mt-2`} {...describe("name")} />
            {err("name")}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={`${id}-tel`} className={labelClass}>Mobile number</label>
            <div className="mt-2 flex gap-2">
              <span aria-hidden="true" className="inline-flex min-h-12 shrink-0 items-center rounded-2xl border border-line bg-leaf-100 px-4 text-base font-medium text-ink">
                +91
              </span>
              <input
                id={`${id}-tel`}
                name="phone"
                type="tel"
                inputMode="numeric"
                required
                pattern="[0-9]{10}"
                maxLength={10}
                autoComplete="tel-national"
                placeholder="98765 43210"
                className={fieldClass}
                {...describe("phone", `${id}-tel-hint`)}
              />
            </div>
            <p id={`${id}-tel-hint`} className="sr-only">Indian mobile number, 10 digits, country code +91 is added for you.</p>
            {err("phone")}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={`${id}-email`} className={labelClass}>
              Email <span className="font-normal text-muted">(optional)</span>
            </label>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="name@example.com" className={`${fieldClass} mt-2`} {...describe("email")} />
            {err("email")}
          </div>

          <div>
            <label htmlFor={`${id}-city`} className={labelClass}>City</label>
            <input id={`${id}-city`} name="city" required autoComplete="address-level2" placeholder="e.g. Pune" className={`${fieldClass} mt-2`} {...describe("city")} />
            {err("city")}
          </div>

          <div>
            <label htmlFor={`${id}-age`} className={labelClass}>Age</label>
            <input id={`${id}-age`} name="age" type="number" inputMode="numeric" min={14} max={90} required placeholder="Years" className={`${fieldClass} mt-2`} {...describe("age")} />
            {err("age")}
          </div>

          <fieldset className="sm:col-span-2" aria-describedby={errors.gender ? `${id}-gender-err` : undefined}>
            <legend className={labelClass}>Gender</legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {["Female", "Male", "Other"].map((g) => (
                <label
                  key={g}
                  className="flex min-h-12 cursor-pointer items-center justify-center rounded-2xl border border-line bg-white px-2 text-[15px] font-semibold text-ink-2 transition-colors hover:border-ink/40 has-[:checked]:border-ink has-[:checked]:bg-leaf-100 has-[:checked]:text-ink has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink has-[:focus-visible]:ring-offset-2"
                >
                  <input type="radio" name="gender" value={g} required className="sr-only" />
                  {g}
                </label>
              ))}
            </div>
            {err("gender")}
          </fieldset>

          {days.length > 0 && (
            <fieldset className="sm:col-span-2">
              <legend className={labelClass}>
                Pick a call time <span className="font-normal text-muted">(optional, India time)</span>
              </legend>
              <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
                {days.map(([key, iso]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={day === key}
                    onClick={() => {
                      setDay(key);
                      setSlotId("");
                    }}
                    className={`min-h-11 shrink-0 rounded-2xl border px-4 text-[15px] font-semibold transition-colors ${day === key ? "border-ink bg-leaf-100 text-ink" : "border-line bg-white text-ink-2 hover:border-ink/40"}`}
                  >
                    {dayLabel(iso)}
                  </button>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {slots
                  .filter((s) => dayKey(s.startsAt) === day)
                  .map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={slotId === String(s.id)}
                      onClick={() => setSlotId(slotId === String(s.id) ? "" : String(s.id))}
                      className={`min-h-11 rounded-2xl border px-2 text-[15px] font-semibold transition-colors ${slotId === String(s.id) ? "border-ink bg-leaf-600 text-white" : "border-line bg-white text-ink-2 hover:border-ink/40"}`}
                    >
                      {timeLabel(s.startsAt)}
                    </button>
                  ))}
              </div>
              <p className="mt-2 text-sm text-muted">
                {slotId ? `Your call: ${whenLabel(slots.find((s) => String(s.id) === slotId)?.startsAt ?? "")}.` : "Skip this and a coach will call you within 24 hours."}
              </p>
            </fieldset>
          )}

          <div className="sm:col-span-2">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            {failed ? (
              <p role="alert" className={`${errorClass} mb-3`}>
                {failed}
              </p>
            ) : null}
            <button type="submit" disabled={pending} className={buttonClass("haldi", "lg", "mt-1 w-full !shadow-none disabled:opacity-60")}>
              {pending ? "Booking…" : "Book my free consultation"}
            </button>
            <p className="mt-4 text-center text-sm leading-6 text-muted">
              Free 20-minute call, no payment needed. By booking you agree to our{" "}
              <Link href="/terms" className="font-semibold text-ink underline underline-offset-2 hover:text-brand-700">
                terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="font-semibold text-ink underline underline-offset-2 hover:text-brand-700">
                privacy policy
              </Link>
              .
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
