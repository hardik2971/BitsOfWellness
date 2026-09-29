import Image from "next/image";
import { Calendar } from "@/components/ui/Icons";
import { TodayDate } from "@/components/ui/TodayDate";

const nutrients = [
  {
    name: "Protein",
    target: "0.8–1.2 g per kg of body weight a day",
    why: "Keeps you full, protects muscle while you lose fat and steadies blood sugar.",
    sources: "Moong and masoor dal, paneer, curd, chana, rajma, eggs, fish, soya and tofu.",
    image: "/images/nutrient-protein.webp",
    alt: "Bowls of paneer, eggs, chana, rajma, dal, tofu, curd and peanuts",
  },
  {
    name: "Fibre",
    target: "25–30 g a day",
    why: "Slows digestion, feeds good gut bacteria and blunts sugar spikes.",
    sources: "Methi, palak, bhindi, beans, carrots, guava, papaya and sprouts.",
    image: "/images/nutrient-fibre.webp",
    alt: "Leafy greens, okra, beans, carrots, papaya and sprouts",
  },
  {
    name: "Good fats",
    target: "20–30% of daily calories",
    why: "Needed for hormones and vitamin absorption. Portion matters more than the type of oil.",
    sources: "Ghee in small amounts, mustard or groundnut oil, nuts, flax and pumpkin seeds.",
    image: "/images/blog-hormonal-foods.webp",
    alt: "Seeds, nuts, avocado, spinach and paneer in small bowls",
  },
  {
    name: "Smart carbs",
    target: "Half your grains as whole grains",
    why: "Your brain runs on carbs. Whole grains and millets release energy slowly.",
    sources: "Ragi, jowar, bajra, brown rice, dalia, oats and whole-wheat roti.",
    image: "/images/nutrient-millets.webp",
    alt: "Ragi, jowar, bajra, brown rice and oats with millet rotis",
  },
];

export function Nutrients() {
  const [lead, ...rest] = nutrients;
  return (
    <section aria-labelledby="nutrients-title" className="bg-cream py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <h2 id="nutrients-title" className="display-lg max-w-[13ch] text-ink">
            Four things every meal needs
          </h2>
          <p className="lead max-w-xl text-muted lg:justify-self-end">
            Most Indian diets are heavy on carbs and light on protein and fibre. Your plan fixes the balance using food
            already in your kitchen.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_1fr]">
          <article className="overflow-hidden rounded-[var(--radius-photo)] bg-white">
            <div className="relative aspect-[4/3]">
              <Image src={lead.image} alt={lead.alt} fill quality={70} sizes="(min-width: 1024px) 600px, 92vw" className="object-cover" />
            </div>
            <div className="p-7 sm:p-9">
              <h3 className="display-md text-ink">{lead.name}</h3>
              <p className="mt-2 font-semibold text-brand-700">{lead.target}</p>
              <p className="mt-4 text-[17px] leading-7 text-ink-2">{lead.why}</p>
              <p className="mt-4 text-[15px] leading-6 text-muted">
                <span className="font-semibold text-ink">Find it in: </span>
                {lead.sources}
              </p>
            </div>
          </article>

          <ul className="flex flex-col gap-6">
            {rest.map((n) => (
              <li key={n.name} className="grid grid-cols-[112px_1fr] gap-5 rounded-3xl bg-white p-4 sm:grid-cols-[150px_1fr] sm:p-5">
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image src={n.image} alt={n.alt} fill quality={70} sizes="150px" className="object-cover" />
                </div>
                <div className="self-center">
                  <h3 className="display-sm text-ink">{n.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-brand-700">{n.target}</p>
                  <p className="mt-2 text-[15px] leading-6 text-ink-2">{n.why}</p>
                  <p className="mt-2 hidden text-sm leading-6 text-muted sm:block">
                    <span className="font-semibold text-ink">Find it in: </span>
                    {n.sources}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const day = [
  { time: "8:00", period: "am", meal: "Breakfast", dish: "Moong dal chilla, mint chutney, curd", kcal: 320, protein: 18, image: "/images/meal-breakfast.webp" },
  { time: "1:30", period: "pm", meal: "Lunch", dish: "Palak dal, mixed sabzi, 2 rotis, brown rice", kcal: 480, protein: 22, image: "/images/healthy-thali.webp" },
  { time: "5:00", period: "pm", meal: "Snack", dish: "Roasted makhana, fruit chaat, green tea", kcal: 180, protein: 6, image: "/images/meal-snack.webp" },
  { time: "8:00", period: "pm", meal: "Dinner", dish: "Paneer tikka with grilled vegetables", kcal: 410, protein: 26, image: "/images/meal-dinner.webp" },
];

export function DayOnPlan() {
  const total = day.reduce((s, d) => s + d.kcal, 0);
  const protein = day.reduce((s, d) => s + d.protein, 0);
  return (
    <section aria-labelledby="day-title" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="day-title" className="display-lg max-w-[14ch] text-ink">
              What a day on the plan looks like
            </h2>
            <p className="lead mt-5 max-w-xl text-muted">
              A sample weight-loss day. Your coach rewrites it around your routine, your region and any health condition.
            </p>
          </div>
          <div className="shrink-0 rounded-3xl bg-leaf-100 px-6 py-4 text-ink">
            <p className="flex items-center gap-2 text-sm font-semibold text-leaf-700">
              <Calendar className="size-4" />
              <span>
                Sample plan for <TodayDate />
              </span>
            </p>
            <p className="display-sm mt-2">{total.toLocaleString("en-IN")} kcal</p>
            <p className="text-sm text-muted">{protein} g protein, 4 meals, zero supplements</p>
          </div>
        </div>

        <ol className="scrollbar-none -mx-4 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {day.map((d) => (
            <li key={d.meal} className="w-[75%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
              <div className="flex items-center gap-3 border-t-2 border-ink pt-4">
                <span className="display-sm text-ink">
                  {d.time}
                  <span className="ml-1 text-base font-semibold">{d.period}</span>
                </span>
                <span className="text-sm text-muted">{d.meal}</span>
              </div>
              <div className="relative mt-5 aspect-square overflow-hidden rounded-[var(--radius-photo)]">
                <Image src={d.image} alt={d.dish} fill quality={70} sizes="(min-width: 1024px) 290px, 75vw" className="object-cover" />
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-ink">{d.dish}</h3>
              <p className="mt-1 text-sm text-muted">
                {d.kcal} kcal, {d.protein} g protein
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
