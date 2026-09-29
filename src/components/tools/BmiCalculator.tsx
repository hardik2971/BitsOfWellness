"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Female, Male, Other } from "@/components/ui/Icons";
import { buttonClass } from "@/components/ui/Button";
import { SuffixInput, UnitToggle, errorClass, labelClass } from "./fields";

type Sex = "male" | "female" | "other";
type Band = "under" | "healthy" | "over" | "obese";

/** Asian-Indian cut-offs (WHO expert consultation 2004, Indian consensus 2009). */
const bands: { key: Band; label: string; range: string; from: number; to: number; swatch: string }[] = [
  { key: "under", label: "Underweight", range: "Below 18.5", from: 15, to: 18.5, swatch: "bg-leaf-300" },
  { key: "healthy", label: "Healthy", range: "18.5 to 22.9", from: 18.5, to: 23, swatch: "bg-leaf-500" },
  { key: "over", label: "Overweight", range: "23 to 24.9", from: 23, to: 25, swatch: "bg-brand-200" },
  { key: "obese", label: "Obese", range: "25 and above", from: 25, to: 32, swatch: "bg-brand-400" },
];
const SCALE_MIN = 15;
const SCALE_MAX = 32;
const pct = (v: number) => ((Math.min(Math.max(v, SCALE_MIN), SCALE_MAX) - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;

function category(bmi: number): { band: Band; label: string; tip: string } {
  if (bmi < 18.5)
    return { band: "under", label: "Underweight", tip: "You may need more energy and protein than you're eating now. A coach can help you gain healthy weight with regular, balanced meals." };
  if (bmi < 23)
    return { band: "healthy", label: "Healthy (Asian range)", tip: "You're in the healthy range. Keep up balanced meals and regular activity, and check your waist measurement too." };
  if (bmi < 25)
    return { band: "over", label: "Overweight (Asian range)", tip: "A few steady habit changes, like protein at every meal and a walk after dinner, can bring you back into the healthy range." };
  return { band: "obese", label: "Obese (Asian range)", tip: "A personalised plan built on home food, with a certified coach checking in, can help you lose weight safely and steadily." };
}

export function BmiCalculator({ compact = false }: { compact?: boolean }) {
  const id = useId();
  const [sex, setSex] = useState<Sex>("male");
  const [hUnit, setHUnit] = useState<"ftin" | "cm">("ftin");
  const [result, setResult] = useState<{ bmi: number; band: Band; label: string; tip: string } | null>(null);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const kg = Number(f.get("weight"));
    const cm = hUnit === "cm" ? Number(f.get("cm")) : Number(f.get("feet")) * 30.48 + Number(f.get("inches") || 0) * 2.54;
    if (!kg || !cm || cm < 50 || kg < 10) {
      setError(
        hUnit === "cm"
          ? "Enter your height in centimetres (for example 162) and your weight in kilograms (for example 64)."
          : "Enter your height in feet and inches (for example 5 ft 4 in) and your weight in kilograms (for example 64).",
      );
      setResult(null);
      return;
    }
    setError("");
    const bmi = kg / (cm / 100) ** 2;
    setResult({ bmi: Math.round(bmi * 10) / 10, ...category(bmi) });
  };

  const sexes: { key: Sex; label: string; Icon: typeof Male }[] = [
    { key: "male", label: "Male", Icon: Male },
    { key: "female", label: "Female", Icon: Female },
    { key: "other", label: "Other", Icon: Other },
  ];

  const invalid = error ? true : undefined;
  const errId = `${id}-error`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-describedby={`${id}-result`}
      className={`grid gap-8 ${compact ? "" : "lg:grid-cols-[1.15fr_1fr] lg:gap-10"}`}
    >
      <div className="min-w-0">
        <fieldset>
          <legend className={labelClass}>Sex</legend>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
            {sexes.map(({ key, label, Icon }) => {
              const on = sex === key;
              return (
                <label
                  key={key}
                  className={`flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-2xl border px-2 text-[15px] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink has-[:focus-visible]:ring-offset-2 ${
                    on ? "border-ink bg-leaf-100 text-ink" : "border-line bg-white text-ink-2 hover:border-ink/40"
                  }`}
                >
                  <input type="radio" name="sex" value={key} checked={on} onChange={() => setSex(key)} className="sr-only" />
                  <Icon className={`size-5 shrink-0 ${on ? "text-leaf-700" : "text-muted"}`} />
                  {label}
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-7">
          <legend className={labelClass}>Height</legend>
          <div className="mt-3 flex flex-wrap items-stretch gap-2 sm:flex-nowrap">
            {hUnit === "ftin" ? (
              <div className="flex min-w-0 flex-1 basis-full gap-2 sm:basis-auto">
                <label className="sr-only" htmlFor={`${id}-ft`}>Feet</label>
                <SuffixInput suffix="ft" id={`${id}-ft`} name="feet" inputMode="numeric" type="number" min={1} max={8} placeholder="5" required aria-invalid={invalid} aria-describedby={error ? errId : undefined} />
                <label className="sr-only" htmlFor={`${id}-in`}>Inches</label>
                <SuffixInput suffix="in" id={`${id}-in`} name="inches" inputMode="numeric" type="number" min={0} max={11} placeholder="4" />
              </div>
            ) : (
              <div className="flex min-w-0 flex-1 basis-full sm:basis-auto">
                <label className="sr-only" htmlFor={`${id}-cm`}>Height in centimetres</label>
                <SuffixInput suffix="cm" id={`${id}-cm`} name="cm" inputMode="numeric" type="number" min={50} max={250} placeholder="162" required aria-invalid={invalid} aria-describedby={error ? errId : undefined} />
              </div>
            )}
            <UnitToggle
              label="Height unit"
              value={hUnit}
              onChange={(v) => setHUnit(v as "ftin" | "cm")}
              options={[{ value: "ftin", label: "ft / in" }, { value: "cm", label: "cm" }]}
            />
          </div>
        </fieldset>

        <div className="mt-7">
          <label htmlFor={`${id}-w`} className={labelClass}>
            Weight
          </label>
          <SuffixInput
            wrapperClassName="mt-3"
            suffix="kg"
            id={`${id}-w`}
            name="weight"
            inputMode="decimal"
            type="number"
            min={10}
            max={400}
            step="0.1"
            placeholder="64"
            required
            aria-invalid={invalid}
            aria-describedby={error ? errId : undefined}
          />
        </div>

        <button type="submit" className={buttonClass("haldi", "lg", "mt-8 w-full !shadow-none sm:w-auto")}>
          Calculate my BMI
        </button>
        <p id={errId} role="alert" className={error ? errorClass : "sr-only"}>
          {error}
        </p>
      </div>

      <BmiReadout id={`${id}-result`} result={result} />
    </form>
  );
}

function BmiReadout({ id, result }: { id: string; result: { bmi: number; band: Band; label: string; tip: string } | null }) {
  return (
    <div className="flex min-w-0 flex-col rounded-[var(--radius-photo)] bg-ink p-6 text-white sm:p-8">
      <div id={id} role="status" aria-live="polite">
        <p className="text-[15px] text-leaf-200">Your BMI</p>
        {result ? (
          <>
            <p className="display-xl mt-2 text-white">{result.bmi.toFixed(1)}</p>
            <p className="display-sm mt-3 text-white">{result.label}</p>
            <p className="mt-3 text-[15px] leading-6 text-leaf-200">{result.tip}</p>
          </>
        ) : (
          <>
            <p className="display-xl mt-2 text-leaf-300" aria-hidden="true">
              &ndash;
            </p>
            <p className="mt-3 text-[15px] leading-6 text-leaf-200">Enter your height and weight to see where you sit on the Asian-Indian scale.</p>
          </>
        )}
      </div>

      {/* Range bar: visual only, the category list below carries the same information as text */}
      <div aria-hidden="true" className="mt-8">
        <div className="relative pt-7">
          {result ? (
            <span
              className="absolute top-0 -translate-x-1/2 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-ink"
              style={{ left: `clamp(1.25rem, ${pct(result.bmi)}%, calc(100% - 1.25rem))` }}
            >
              {result.bmi.toFixed(1)}
            </span>
          ) : null}
          <div className="flex h-3 gap-0.5 overflow-hidden rounded-full">
            {bands.map((b) => (
              <span
                key={b.key}
                className={`${b.swatch} h-full transition-opacity ${result && result.band !== b.key ? "opacity-45" : ""}`}
                style={{ width: `${((b.to - b.from) / (SCALE_MAX - SCALE_MIN)) * 100}%` }}
              />
            ))}
          </div>
          {result ? (
            <span
              className="absolute top-[1.35rem] h-5 w-1 -translate-x-1/2 rounded-full bg-white ring-2 ring-ink"
              style={{ left: `${pct(result.bmi)}%` }}
            />
          ) : null}
        </div>
        <div className="relative mt-2 h-4 text-xs text-leaf-200">
          {[18.5, 23, 25].map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: `${pct(t)}%` }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <ul className="mt-6 divide-y divide-white/15 border-y border-white/15 text-[15px]">
        {bands.map((b) => {
          const current = result?.band === b.key;
          return (
            <li key={b.key} className={`flex items-center gap-3 py-2.5 ${current ? "font-semibold text-white" : "text-leaf-200"}`}>
              <span aria-hidden="true" className={`size-3 shrink-0 rounded-full ${b.swatch}`} />
              <span className="flex-1">
                {b.label}
                {current ? <span className="sr-only"> (your result)</span> : null}
              </span>
              <span className="tabular-nums">{b.range}</span>
            </li>
          );
        })}
      </ul>

      {result && result.band !== "healthy" ? (
        <Link
          href="/pricing#book"
          className="mt-6 inline-flex min-h-11 items-center self-start font-semibold text-white underline decoration-2 underline-offset-4 hover:text-brand-300"
        >
          Talk to a coach about your result
        </Link>
      ) : (
        <p className="mt-6 text-sm leading-6 text-leaf-200">BMI is a screening number, not a diagnosis. It doesn&apos;t tell muscle from fat.</p>
      )}
    </div>
  );
}
