import Image from "next/image";
import Link from "next/link";
import { illustrativeMemberPhotos, members, stats } from "@/lib/data";
import { MemberWall } from "./MemberWall";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/Icons";

const programs = [
  {
    name: "Weight loss",
    body: "Steady, 2–4 kg a month on home food, with cheat meals planned in.",
    href: "/weight-loss",
    image: "/images/weight-loss-hero.webp",
  },
  {
    name: "PCOS and PCOD",
    body: "Hormone-friendly meals, seed cycling and movement to ease symptoms and regulate cycles.",
    href: "/programs#disease-management",
    image: "/images/blog-hormonal-foods.webp",
  },
  {
    name: "Diabetes",
    body: "Low-glycemic Indian plates and meal timing that work alongside your medication.",
    href: "/programs#disease-management",
    image: "/images/program-diabetes.webp",
  },
  {
    name: "Thyroid",
    body: "Iodine, selenium and protein in the right amounts, planned around your tablet timing.",
    href: "/programs#disease-management",
    image: "/images/program-thyroid.webp",
  },
  {
    name: "Personal training",
    body: "1:1 online sessions with ACE-certified trainers, paired with your nutrition plan.",
    href: "/personal-training",
    image: "/images/home-workout.webp",
  },
];

export function ProgramRows() {
  return (
    <section aria-labelledby="programs-title" className="bg-ink py-20 text-white sm:py-28">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 id="programs-title" className="display-lg max-w-[12ch] text-white">
            A plan for what your body needs right now
          </h2>
          <p className="lead max-w-lg text-leaf-200 lg:justify-self-end">
            Every program pairs you with a certified coach, and a doctor when your reports need one.
          </p>
        </div>

        <ul className="mt-14 border-t border-white/15">
          {programs.map((p) => (
            <li key={p.name} className="border-b border-white/15">
              <Link
                href={p.href}
                className="group grid grid-cols-[72px_1fr_auto] items-center gap-x-5 gap-y-1 py-6 sm:grid-cols-[96px_1fr_1.3fr_auto] sm:gap-8"
              >
                <span className="relative row-span-2 block aspect-square overflow-hidden rounded-2xl sm:row-span-1">
                  <Image src={p.image} alt="" fill quality={70} sizes="96px" className="object-cover transition duration-500 group-hover:scale-105" />
                </span>
                <span className="display-sm self-end text-white group-hover:text-brand-300 sm:self-center">{p.name}</span>
                <span className="col-start-2 row-start-2 self-start text-[15px] leading-6 text-leaf-200 sm:col-start-3 sm:row-start-1 sm:self-center">{p.body}</span>
                <span className="col-start-3 row-span-2 row-start-1 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-brand-500 group-hover:text-ink sm:col-start-4 sm:row-span-1">
                  <ArrowRight className="size-5" />
                  <span className="sr-only">Explore {p.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  { title: "Tell us about you", body: "A free 20-minute call about your routine, food habits, reports and goal." },
  { title: "Get your plan", body: "Your coach builds meals around what your family already cooks, within 48 hours." },
  { title: "Check in daily", body: "Log meals on the app and message your coach. Plans are updated every week." },
  { title: "Keep it off", body: "We taper support slowly so the habits stay after the plan ends." },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="py-20 sm:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-photo)] sm:aspect-[4/3] lg:aspect-[4/5]">
          <Image
            src="/images/coach-video-call.webp"
            alt="A member on a video call with her nutrition coach"
            fill
            quality={70}
            sizes="(min-width: 1024px) 560px, 92vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 id="how-title" className="display-lg max-w-[12ch] text-ink">
            How coaching works
          </h2>
          <ol className="mt-10 space-y-8">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4">
                <span aria-hidden="true" className="display-sm flex size-12 items-center justify-center rounded-full bg-leaf-200 text-ink">
                  {i + 1}
                </span>
                <div>
                  <h3 className="display-sm text-ink">{s.title}</h3>
                  <p className="mt-1 text-[16px] leading-7 text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <LinkButton href="/pricing#book" variant="haldi" className="mt-10">
            Book a free consultation
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

export function Voices() {
  const memberCount = stats.find((s) => s.label === "Users Globally")?.value ?? "2 Lakh+";
  return (
    <section aria-labelledby="voices-title" className="bg-leaf-200 py-20 sm:py-28">
      <MemberWall members={members} memberCount={memberCount.replace("Lakh", "lakh")} illustrative={illustrativeMemberPhotos} />
      <div className="container-x">
        <dl className="mx-auto mt-16 grid max-w-[1150px] grid-cols-2 gap-y-10 border-t border-ink/15 pt-10 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <dt className="text-sm text-ink-2">{s.label}</dt>
              <dd className="display-md order-first text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ToolsTeaser() {
  return (
    <section aria-labelledby="tools-title" className="py-20 sm:py-28">
      <div className="container-x">
        <h2 id="tools-title" className="display-lg max-w-[14ch] text-ink">
          Know your numbers before you start
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Link href="/bmi-calculator" className="group relative overflow-hidden rounded-[var(--radius-photo)] bg-brand-100 p-8 sm:p-10">
            <p className="display-xl text-brand-700" aria-hidden="true">
              22.9
            </p>
            <h3 className="display-sm mt-6 text-ink">BMI calculator</h3>
            <p className="mt-2 max-w-sm text-[16px] leading-7 text-ink-2">
              Check your body mass index against the healthy range for South Asian adults.
            </p>
            <span className="mt-6 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 group-hover:text-brand-700">
              Calculate my BMI
            </span>
          </Link>
          <Link href="/fat-to-fit#macro-calculator" className="group relative overflow-hidden rounded-[var(--radius-photo)] bg-leaf-100 p-8 sm:p-10">
            <p className="display-xl text-leaf-700" aria-hidden="true">
              1,480
            </p>
            <h3 className="display-sm mt-6 text-ink">Macro and calorie calculator</h3>
            <p className="mt-2 max-w-sm text-[16px] leading-7 text-ink-2">
              Find your daily calories, protein, carbs and fats for a safe rate of weight loss.
            </p>
            <span className="mt-6 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 group-hover:text-leaf-700">
              Work out my macros
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
