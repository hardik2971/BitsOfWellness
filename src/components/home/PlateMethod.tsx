import Image from "next/image";

const parts = [
  {
    share: "Half the plate",
    title: "Sabzi and salad",
    body: "Fibre and water keep you full on fewer calories. Think lauki, bhindi, palak, beans, cucumber and tomato.",
    swatch: "bg-leaf-600",
  },
  {
    share: "A quarter",
    title: "Protein",
    body: "Dal, paneer, chana, rajma, eggs, fish or tofu. Protein at every meal is what stops the 4 pm cravings.",
    swatch: "bg-brand-500",
  },
  {
    share: "A quarter",
    title: "Roti, rice or millets",
    body: "Whole grains, portioned, never banned. Swap in ragi, jowar or bajra a few times a week.",
    swatch: "bg-leaf-300",
  },
  {
    share: "On the side",
    title: "Curd or chaas",
    body: "A small bowl for gut health and calcium. Buttermilk counts too.",
    swatch: "bg-white ring-2 ring-line",
  },
];

/**
 * Signature section: the plate itself is the chart. A conic ring around the thali
 * photo shows the ½ / ¼ / ¼ split, keyed to the legend beside it.
 */
export function PlateMethod() {
  return (
    <section aria-labelledby="plate-title" className="py-20 sm:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <figure className="relative mx-auto w-full max-w-[460px]">
          <div
            className="rounded-full p-4 sm:p-5"
            style={{
              background:
                "conic-gradient(var(--color-leaf-600) 0 50%, var(--color-brand-500) 50% 75%, var(--color-leaf-300) 75% 100%)",
            }}
          >
            <div className="relative aspect-square overflow-hidden rounded-full border-[6px] border-white">
              <Image
                src="/images/healthy-thali.webp"
                alt="Overhead view of a portioned Indian thali"
                fill
                quality={70}
                sizes="(min-width: 1024px) 440px, 85vw"
                className="object-cover"
              />
            </div>
          </div>
          <span className="absolute -right-2 top-1/2 -translate-y-1/2 rounded-full bg-leaf-600 px-3 py-1.5 text-sm font-semibold text-white sm:-right-6">
            ½
          </span>
          <span className="absolute bottom-6 left-0 rounded-full bg-brand-500 px-3 py-1.5 text-sm font-semibold text-ink sm:-left-4">
            ¼
          </span>
          <span className="absolute left-0 top-6 rounded-full bg-leaf-300 px-3 py-1.5 text-sm font-semibold text-ink sm:-left-4">
            ¼
          </span>
          <figcaption className="sr-only">
            Plate split: half sabzi and salad, a quarter protein, a quarter whole grains, with curd on the side.
          </figcaption>
        </figure>

        <div>
          <h2 id="plate-title" className="display-lg max-w-[14ch] text-ink">
            One plate you can build in any kitchen
          </h2>
          <p className="lead mt-5 max-w-xl text-muted">
            We don&apos;t hand you a list of banned foods. Your coach teaches you this split, then fits it to your
            region, your family&apos;s cooking and your medical needs.
          </p>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {parts.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span aria-hidden="true" className={`mt-1.5 size-4 shrink-0 rounded-full ${p.swatch}`} />
                <div>
                  <p className="text-sm text-muted">{p.share}</p>
                  <h3 className="display-sm text-ink">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-ink-2">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
