"use client";

import { useId, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/Button";
import { SelectField, SuffixInput, UnitToggle, errorClass, labelClass } from "./fields";

type Result = { kcal: number; protein: number; fat: number; carbs: number };

const activity = [
  { value: "1.2", label: "Little or no exercise" },
  { value: "1.375", label: "Light exercise (1–3 days a week)" },
  { value: "1.55", label: "Moderate exercise (3–5 days a week)" },
  { value: "1.725", label: "Heavy exercise (6–7 days a week)" },
];
const speed = [
  { value: "250", label: "Easy (1–2 kg a month)" },
  { value: "500", label: "Moderate (2–3 kg a month)" },
  { value: "750", label: "Fast (3–4 kg a month)" },
];

export function MacroCalculator() {
  const id = useId();
  const [hUnit, setHUnit] = useState("ftin");
  const [wUnit, setWUnit] = useState("kg");
  const [res, setRes] = useState<Result | null>(null);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const cm = hUnit === "cm" ? Number(f.get("cm")) : Number(f.get("feet")) * 30.48 + Number(f.get("inches") || 0) * 2.54;
    const kg = wUnit === "kg" ? Number(f.get("weight")) : Number(f.get("weight")) * 0.4536;
    const age = Number(f.get("age"));
    if (!cm || !kg || !age) {
      const missing = [!cm && "height", !kg && "weight", !age && "age"].filter(Boolean).join(", ").replace(/, ([^,]*)$/, " and $1");
      setError(`Add your ${missing} to see your daily targets.`);
      setRes(null);
      return;
    }
    setError("");
    // Mifflin–St Jeor
    const bmr = 10 * kg + 6.25 * cm - 5 * age + (f.get("sex") === "female" ? -161 : 5);
    const kcal = Math.max(1200, Math.round(bmr * Number(f.get("activity")) - Number(f.get("speed"))));
    const protein = Math.round(kg * 1.2);
    const fat = Math.round((kcal * 0.28) / 9);
    const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
    setRes({ kcal, protein, fat, carbs });
  };

  const errId = `${id}-error`;
  const errProps = error ? { "aria-invalid": true as const, "aria-describedby": errId } : {};

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
      <form onSubmit={onSubmit} noValidate className="grid min-w-0 gap-6 sm:grid-cols-2">
        <fieldset className="min-w-0 sm:col-span-2">
          <legend className={labelClass}>Height</legend>
          <div className="mt-3 flex flex-wrap gap-2 sm:flex-nowrap">
            {hUnit === "ftin" ? (
              <div className="flex min-w-0 flex-1 basis-full gap-2 sm:basis-auto">
                <label htmlFor={`${id}-ft`} className="sr-only">Feet</label>
                <SuffixInput suffix="ft" id={`${id}-ft`} name="feet" type="number" inputMode="numeric" min={1} max={8} placeholder="5" {...errProps} />
                <label htmlFor={`${id}-in`} className="sr-only">Inches</label>
                <SuffixInput suffix="in" id={`${id}-in`} name="inches" type="number" inputMode="numeric" min={0} max={11} placeholder="4" />
              </div>
            ) : (
              <div className="flex min-w-0 flex-1 basis-full sm:basis-auto">
                <label htmlFor={`${id}-cm`} className="sr-only">Height in centimetres</label>
                <SuffixInput suffix="cm" id={`${id}-cm`} name="cm" type="number" inputMode="numeric" min={50} max={250} placeholder="162" {...errProps} />
              </div>
            )}
            <UnitToggle label="Height unit" value={hUnit} onChange={setHUnit} options={[{ value: "ftin", label: "ft / in" }, { value: "cm", label: "cm" }]} />
          </div>
        </fieldset>

        <div className="min-w-0 sm:col-span-2">
          <label htmlFor={`${id}-w`} className={labelClass}>Weight</label>
          <div className="mt-3 flex gap-2">
            <SuffixInput
              suffix={wUnit === "kg" ? "kg" : "lb"}
              id={`${id}-w`}
              name="weight"
              type="number"
              inputMode="decimal"
              step="0.1"
              placeholder={wUnit === "kg" ? "64" : "141"}
              {...errProps}
            />
            <UnitToggle label="Weight unit" value={wUnit} onChange={setWUnit} options={[{ value: "kg", label: "kg" }, { value: "lbs", label: "lb" }]} />
          </div>
        </div>

        <div className="min-w-0">
          <label htmlFor={`${id}-age`} className={labelClass}>Age</label>
          <SuffixInput wrapperClassName="mt-3" suffix="years" id={`${id}-age`} name="age" type="number" inputMode="numeric" min={12} max={100} placeholder="32" className="!pr-16" {...errProps} />
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-sex`} className={labelClass}>Sex</label>
          <SelectField id={`${id}-sex`} name="sex" wrapperClassName="mt-3" defaultValue="male">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </SelectField>
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-act`} className={labelClass}>How much you exercise</label>
          <SelectField id={`${id}-act`} name="activity" wrapperClassName="mt-3" defaultValue="1.2">
            {activity.map((a) => (
              <option key={a.value} value={a.value}>{a.label}</option>
            ))}
          </SelectField>
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-spd`} className={labelClass}>How fast you want to lose weight</label>
          <SelectField id={`${id}-spd`} name="speed" wrapperClassName="mt-3" defaultValue="250">
            {speed.map((a) => (
              <option key={a.value} value={a.value}>{a.label}</option>
            ))}
          </SelectField>
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className={buttonClass("haldi", "lg", "w-full !shadow-none sm:w-auto")}>
            Work out my macros
          </button>
          <p id={errId} role="alert" className={error ? errorClass : "sr-only"}>
            {error}
          </p>
        </div>
      </form>

      <MacroReadout res={res} />
    </div>
  );
}

function MacroReadout({ res }: { res: Result | null }) {
  const rows = [
    { key: "protein", label: "Protein", grams: res?.protein, kcalPerG: 4, swatch: "bg-leaf-400" },
    { key: "carbs", label: "Carbs", grams: res?.carbs, kcalPerG: 4, swatch: "bg-brand-300" },
    { key: "fat", label: "Fat", grams: res?.fat, kcalPerG: 9, swatch: "bg-leaf-200" },
  ];
  return (
    <div role="status" aria-live="polite" className="flex min-w-0 flex-col rounded-[var(--radius-photo)] bg-ink p-6 text-white sm:p-8">
      <p className="text-[15px] text-leaf-200">Your daily calories</p>
      {res ? (
        <p className="mt-2 flex items-baseline gap-2">
          <span className="display-xl text-white">{res.kcal.toLocaleString("en-IN")}</span>
          <span className="text-lg font-semibold text-leaf-200">kcal</span>
        </p>
      ) : (
        <>
          <p className="display-xl mt-2 text-leaf-300" aria-hidden="true">
            &ndash;
          </p>
          <p className="mt-3 text-[15px] leading-6 text-leaf-200">Fill in the form to see your calories and how to split them.</p>
        </>
      )}

      <dl className="mt-8 space-y-5">
        {rows.map((r) => {
          const share = res && r.grams !== undefined ? Math.round(((r.grams * r.kcalPerG) / res.kcal) * 100) : 0;
          return (
            <div key={r.key}>
              <dt className="flex items-center gap-2 text-[15px] text-leaf-200">
                <span aria-hidden="true" className={`size-3 rounded-full ${r.swatch}`} />
                {r.label}
              </dt>
              <dd className="mt-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="display-sm text-white">{res ? `${r.grams} g` : "–"}</span>
                  {res ? <span className="text-sm tabular-nums text-leaf-200">{share}% of calories</span> : null}
                </span>
                <span aria-hidden="true" className="mt-2 block h-2.5 overflow-hidden rounded-full bg-white/10">
                  <span className={`block h-full rounded-full ${r.swatch}`} style={{ width: `${Math.min(share, 100)}%` }} />
                </span>
              </dd>
            </div>
          );
        })}
      </dl>

      <p className="mt-8 text-sm leading-6 text-leaf-200">
        Based on the Mifflin–St Jeor equation, with protein at 1.2 g per kg of body weight. We never go below 1,200 kcal a day.
      </p>
    </div>
  );
}
