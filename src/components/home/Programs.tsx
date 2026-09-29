import Image from "next/image";
import Link from "next/link";
import { illustrativeMemberPhotos, members, stats } from "@/lib/data";
import { MemberWall } from "./MemberWall";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRight, Dumbbell, Heart, Leaf, Sparkle, Target } from "@/components/ui/Icons";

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

const programIcons = [Leaf, Sparkle, Heart, Target, Dumbbell];

/** Subtle diagonal line texture for the hover band. */
const bandTexture = {
  backgroundImage:
    "repeating-linear-gradient(-18deg, rgb(255 255 255 / 0.09) 0 1.5px, transparent 1.5px 9px)",
};

/**
 * Program list. On hover / keyboard focus (desktop) a full-width haldi band
 * slides in behind the row, the text turns ink, and a tilted photo pops out.
 */
export function ProgramRows() {
  return (
    <section aria-labelledby="programs-title" className="overflow-x-clip bg-ink py-20 text-white sm:py-28">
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
          {programs.map((p, i) => {
            const Icon = programIcons[i % programIcons.length];
            return (
              <li key={p.name} className="border-b border-white/15">
                <Link
                  href={p.href}
                  className="group relative grid grid-cols-[3rem_1fr_auto] items-center gap-x-5 gap-y-2 py-7 focus-visible:outline-none sm:gap-x-8 lg:grid-cols-[3.5rem_minmax(0,0.9fr)_minmax(0,1.2fr)_220px_auto] lg:py-10"
                >
                  {/* full-bleed haldi band */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 scale-y-75 bg-brand-500 opacity-0 transition duration-500 ease-out group-hover:scale-y-100 group-hover:opacity-100 group-focus-visible:scale-y-100 group-focus-visible:opacity-100"
                    style={bandTexture}
                  />

                  <Icon className="relative row-span-2 size-10 text-brand-300 transition-colors group-hover:text-ink group-focus-visible:text-ink lg:row-span-1 lg:size-12" />

                  <span className="relative">
                    <span className="block text-[15px] font-semibold text-brand-300 transition-colors group-hover:text-ink group-focus-visible:text-ink">
                      {String(i + 1).padStart(2, "0")}.
                    </span>
                    <span className="display-sm mt-1 block text-white transition-colors group-hover:text-ink group-focus-visible:text-ink">{p.name}</span>
                  </span>

                  <span className="relative col-start-2 row-start-2 text-[15px] leading-6 text-leaf-200 transition-colors group-hover:text-ink group-focus-visible:text-ink lg:col-start-3 lg:row-start-1 lg:text-base lg:leading-7">
                    {p.body}
                  </span>

                  {/* tilted photo that pops out of the band (desktop only) */}
                  <span aria-hidden="true" className="relative hidden h-full lg:block">
                    <span className="absolute left-1/2 top-1/2 z-10 block aspect-[3/4] w-[200px] -translate-x-1/2 -translate-y-1/2 rotate-[10deg] scale-75 overflow-hidden rounded-3xl opacity-0 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] ring-4 ring-white/90 transition duration-500 ease-out group-hover:-rotate-[5deg] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:-rotate-[5deg] group-focus-visible:scale-100 group-focus-visible:opacity-100">
                      <Image src={p.image} alt="" fill quality={70} sizes="200px" className="object-cover" />
                    </span>
                  </span>

                  <span className="relative col-start-3 row-span-2 row-start-1 inline-flex size-12 items-center justify-center rounded-full text-white ring-2 ring-white/50 transition group-hover:bg-white group-hover:text-ink group-hover:ring-white group-focus-visible:bg-white group-focus-visible:text-ink lg:col-start-5 lg:row-span-1 lg:size-16">
                    <ArrowRight className="size-5 lg:size-6" />
                    <span className="sr-only">Explore {p.name}</span>
                  </span>
                </Link>
              </li>
            );
          })}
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
    </section>
  );
}
