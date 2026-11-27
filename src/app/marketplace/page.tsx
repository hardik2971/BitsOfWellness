import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { absoluteUrl, breadcrumbLd, pageMeta } from "@/lib/seo";
import { categoryOrder, getStore, type Product } from "@/lib/products";
import { AddToCart, CartProvider } from "@/components/marketplace/Cart";
import { LinkButton } from "@/components/ui/Button";
import { ContactCta, PageHero } from "@/components/sections/Common";
import { StoreBadges } from "@/components/sections/StoreBadges";
import { WhatsApp } from "@/components/ui/Icons";
import { JsonLd } from "@/components/seo/JsonLd";

// Re-read the admin catalogue at most every 5 minutes.
export const revalidate = 300;

export const metadata: Metadata = pageMeta({
  title: "Marketplace – Herbalife Nutrition Shakes, Protein & Energy Drinks",
  description:
    "Buy Herbalife Nutrition Formula 1 shakes, ShakeMate protein and Afresh energy drinks through your Bites Of Wellness coach, with guidance on how to fit them into a home-food plan.",
  path: "/marketplace",
  keywords: ["Herbalife Formula 1 shake", "Herbalife India price", "Herbalife Afresh", "Herbalife ShakeMate", "meal replacement shake India"],
});

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function orderHref(p: Product) {
  const text = `Hi, I'd like to order: ${p.name} (${inr(p.price)}).`;
  return `${site.whatsappHref}?text=${encodeURIComponent(text)}`;
}

function group(products: Product[]) {
  const map = new Map<string, Product[]>();
  for (const p of products) map.set(p.category, [...(map.get(p.category) ?? []), p]);
  const rank = (c: string) => (categoryOrder.includes(c) ? categoryOrder.indexOf(c) : categoryOrder.length);
  return [...map.entries()].sort(([a], [b]) => rank(a) - rank(b));
}

function ProductCard({ product: p, checkout }: { product: Product; checkout: boolean }) {
  const off = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
  const remote = /^https?:\/\//.test(p.image);
  return (
    <article className="flex flex-col overflow-hidden rounded-[var(--radius-photo)] bg-white shadow-card ring-1 ring-line">
      <div className="relative aspect-square bg-cream">
        <Image
          src={p.image}
          alt={p.name}
          fill
          quality={75}
          unoptimized={remote}
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 92vw"
          className="object-cover"
        />
        {p.isFeatured ? (
          <span className="absolute left-3 top-3 rounded-full bg-brand-700 px-3 py-1 text-xs font-semibold text-white">
            Coach&apos;s pick
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[17px] font-semibold leading-snug text-ink">{p.name}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-6 text-muted">{p.description}</p>
        <p className="mt-4 flex items-baseline gap-2">
          <span className="text-xl font-bold text-ink">{inr(p.price)}</span>
          {off ? (
            <>
              <span className="text-sm text-muted line-through">{inr(p.mrp)}</span>
              <span className="text-sm font-semibold text-leaf-700">{off}% off</span>
            </>
          ) : null}
        </p>
        {checkout ? (
          <>
            <AddToCart product={p} />
            <a
              href={orderHref(p)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline"
            >
              <WhatsApp className="size-4" />
              Ask on WhatsApp
            </a>
          </>
        ) : (
          <a
            href={orderHref(p)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[15px] font-semibold text-white hover:bg-leaf-900"
          >
            <WhatsApp className="size-5" />
            Order on WhatsApp
          </a>
        )}
      </div>
    </article>
  );
}

export default async function MarketplacePage() {
  const store = await getStore();
  const { products, checkout } = store;
  const groups = group(products);

  return (
    <CartProvider products={products} freeDeliveryAbove={store.freeDeliveryAbove} deliveryCharge={store.deliveryCharge}>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Marketplace", path: "/marketplace" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: products.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Product",
              name: p.name,
              description: p.description,
              image: /^https?:\/\//.test(p.image) ? p.image : absoluteUrl(p.image),
              brand: { "@type": "Brand", name: "Herbalife" },
              offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", url: absoluteUrl("/marketplace") },
            },
          })),
        }}
      />

      <PageHero
        title="Herbalife Nutrition, picked by your coach"
        intro="Formula 1 shakes, protein and energy drinks — and a coach who tells you where they fit around dal, roti and family dinners. Order here, on WhatsApp or in the app."
        actions={
          <>
            <LinkButton href="#products" variant="haldi" size="lg">
              Browse products
            </LinkButton>
            <LinkButton href="/pricing#book" variant="outline" size="lg">
              Ask a coach first
            </LinkButton>
          </>
        }
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {groups.map(([cat, items]) => (
            <li key={cat}>
              <a
                href={`#${slug(cat)}`}
                className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[15px] font-semibold text-ink ring-1 ring-line hover:bg-leaf-100"
              >
                {cat} <span className="ml-1.5 text-muted">({items.length})</span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div id="products" className="scroll-mt-24">
        {groups.map(([cat, items], i) => (
          <section
            key={cat}
            id={slug(cat)}
            aria-labelledby={`${slug(cat)}-title`}
            className={`scroll-mt-24 py-14 sm:py-20 ${i % 2 ? "bg-cream" : ""}`}
          >
            <div className="container-x">
              <h2 id={`${slug(cat)}-title`} className="display-md text-ink">
                {cat}
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((p) => (
                  <ProductCard key={p.id} product={p} checkout={checkout} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="how-title" className="bg-ink py-16 text-white sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <h2 id="how-title" className="display-md text-white">
              How ordering works
            </h2>
            <ol className="mt-6 space-y-3 text-[16px] leading-7 text-leaf-200">
              <li>1. Add products to your cart and place the order — or tap WhatsApp to ask first.</li>
              <li>2. Our team calls to confirm stock, delivery address and payment.</li>
              <li>3. You get a plan for when to take it alongside your meals.</li>
            </ol>
          </div>
          <div>
            <p className="text-[16px] leading-7 text-leaf-200">
              Prefer the app? The same products and prices are in the Store tab, and your orders show up in one place.
            </p>
            <StoreBadges className="mt-4" />
          </div>
        </div>
      </section>

      <section className="py-10">
        <p className="container-x text-sm leading-6 text-muted">
          Prices shown are Herbalife India list prices and may change; your coach confirms the final price before you
          pay. Herbalife, Formula 1, ShakeMate and Afresh are trademarks of Herbalife International, Inc. These products
          are not intended to diagnose, treat, cure or prevent any disease — talk to your doctor if you are pregnant,
          nursing or have a medical condition.
        </p>
      </section>

      <ContactCta />
      {checkout ? <div aria-hidden="true" className="h-20" /> : null}
    </CartProvider>
  );
}
