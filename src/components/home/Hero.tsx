import Image from "next/image";
import { LinkButton } from "@/components/ui/Button";
import { GoogleG, Star } from "@/components/ui/Icons";
import { thaliTotals } from "@/lib/thali";
import { ThaliHotspots } from "./ThaliHotspots";

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ink text-white">
      {/* curry-leaf texture: two soft leaf-green glows, no gradients on text */}
      <div aria-hidden="true" className="absolute -left-40 top-1/3 size-[520px] rounded-full bg-leaf-700/40 blur-3xl" />
      <div className="container-x relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-6 lg:py-24">
        <div>
          <h1 id="hero-title" className="display-xl max-w-[13ch] text-white !text-[clamp(2.3rem,1.4rem+3.4vw,4.25rem)]">
            Lose weight on the food you grew up eating.
          </h1>
          <p className="lead mt-6 max-w-xl text-leaf-200">
            Personal nutrition coaches who plan around dal, roti and your family&apos;s recipes. No crash diets, no
            compulsory shakes, no giving up the Sunday paratha.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <LinkButton href="/pricing#book" variant="haldi" size="lg">
              Book a free consultation
            </LinkButton>
            <LinkButton href="/bmi-calculator" variant="light" size="lg" className="!bg-transparent !text-white ring-2 ring-white/40 hover:!bg-white/10">
              Check your BMI
            </LinkButton>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-sm text-leaf-200">
            <li className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-white">
                <GoogleG className="size-5" />
              </span>
              <span>
                <span className="flex items-center gap-1 text-base font-semibold text-white">
                  4.9 on Google
                  <span className="flex text-brand-400" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="size-3.5" />
                    ))}
                  </span>
                </span>
                from 20,000+ reviews
              </span>
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] lg:mr-[-4rem] lg:max-w-[600px]">
          <div className="relative aspect-square">
            <div className="absolute inset-0 overflow-hidden rounded-full ring-[10px] ring-white/10">
              <Image
                src="/images/hero-thali.webp"
                alt="A balanced Indian thali: sabzi and salad, moong dal, paneer, rotis, brown rice and curd"
                fill
                loading="eager"
                fetchPriority="low"
                quality={70}
                sizes="(min-width: 1024px) 600px, (min-width: 640px) 520px, 90vw"
                className="object-cover"
              />
            </div>
            {/* hotspots sit outside the clipped circle so their cards aren't cut off */}
            <ThaliHotspots />
          </div>
          <p className="absolute -bottom-2 left-2 max-w-[16rem] rounded-2xl bg-white px-4 py-3 text-sm leading-snug text-ink shadow-card sm:left-6">
            <strong className="block font-semibold">
              Today&apos;s lunch, {thaliTotals.kcal} kcal
            </strong>
            {thaliTotals.protein} g protein. Tap a dot on the plate to see each item.
          </p>
        </div>
      </div>
    </section>
  );
}
