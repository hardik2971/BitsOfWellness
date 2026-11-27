import "server-only";

import { adminGet } from "./admin-api";

/**
 * Marketplace catalogue — Herbalife Nutrition products.
 *
 * The admin panel (Store → Products) is the source of truth. When ADMIN_API_URL and
 * ADMIN_APP_KEY are set, the /marketplace page reads the live list from the admin's
 * content API (the one the app uses), so changes there show up here within 5 minutes,
 * and orders are placed into the admin. Without them (or if the admin is unreachable)
 * this static list is shown and ordering falls back to WhatsApp.
 *
 * Prices are herbalife.com/en-in list prices on 27 Nov 2026 — re-check before launch.
 * Images in /public/images/products are "photo coming soon" placeholders: overwrite
 * each file with the official pack photo or a Higgsfield export, same filename.
 */

export type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  mrp: number;
  category: string;
  description: string;
  isFeatured: boolean;
};

const fallback: Product[] = [
  {
    id: "f1-kulfi-500",
    name: "Herbalife Formula 1 Nutritional Shake Mix – Kulfi (500 g)",
    image: "/images/products/herbalife_f1_kulfi.jpg",
    price: 2179, mrp: 2179, category: "Meal Shakes", isFeatured: true,
    description: "Formula 1 meal-replacement shake in a kulfi flavour. Mix 25 g (3 scoops) with 300 ml of skimmed milk for a balanced breakfast. About 20 servings.",
  },
  {
    id: "f1-vanilla-750",
    name: "Herbalife Formula 1 Nutritional Shake Mix – Vanilla (750 g)",
    image: "/images/products/herbalife_f1_vanilla.jpg",
    price: 3227, mrp: 3227, category: "Meal Shakes", isFeatured: true,
    description: "Formula 1 meal-replacement shake in a classic vanilla flavour. Mix 25 g (3 scoops) with 300 ml of skimmed milk. 30 servings.",
  },
  {
    id: "f1-mango-750",
    name: "Herbalife Formula 1 Nutritional Shake Mix – Mango (750 g)",
    image: "/images/products/herbalife_f1_mango.jpg",
    price: 3227, mrp: 3227, category: "Meal Shakes", isFeatured: true,
    description: "Formula 1 meal-replacement shake in a mango flavour. Mix 25 g (3 scoops) with 300 ml of skimmed milk. 30 servings.",
  },
  {
    id: "f1-rose-kheer-750",
    name: "Herbalife Formula 1 Nutritional Shake Mix – Rose Kheer (750 g)",
    image: "/images/products/herbalife_f1_rose_kheer.jpg",
    price: 3227, mrp: 3227, category: "Meal Shakes", isFeatured: false,
    description: "Formula 1 meal-replacement shake in a rose kheer flavour. Mix 25 g (3 scoops) with 300 ml of skimmed milk. 30 servings.",
  },
  {
    id: "shakemate-500",
    name: "Herbalife ShakeMate – Milk-Based Protein Blend (500 g)",
    image: "/images/products/herbalife_shakemate.jpg",
    price: 653, mrp: 653, category: "Protein", isFeatured: false,
    description: "Milk-based protein blend to add to your Formula 1 shake when you mix it with water instead of milk.",
  },
  {
    id: "afresh-lemon-50",
    name: "Herbalife Afresh Energy Drink Mix – Lemon (50 g)",
    image: "/images/products/herbalife_afresh_lemon.jpg",
    price: 812, mrp: 812, category: "Energy Drinks", isFeatured: true,
    description: "Low-calorie lemon drink mix with tea extract. Mix 1 g with 160 ml of hot or cold water in place of tea or coffee. 50 servings.",
  },
  {
    id: "breakfast-starter-pack",
    name: "Herbalife Breakfast Starter Pack",
    image: "/images/products/herbalife_breakfast_pack.jpg",
    price: 4692, mrp: 4692, category: "Combos", isFeatured: true,
    description: "Formula 1 Shake Vanilla (750 g) + ShakeMate (500 g) + Afresh Lemon (50 g). A month of shake breakfasts with your coach's plan.",
  },
];

type ApiProduct = Omit<Product, "id"> & { id: number | string };
type ContentPayload = { products?: ApiProduct[]; settings?: Record<string, string> };

export type Store = {
  products: Product[];
  /** True when products come live from the admin, so the website can place real orders. */
  checkout: boolean;
  freeDeliveryAbove: number;
  deliveryCharge: number;
};

const num = (v: string | undefined, fallback: number) => (Number.isFinite(Number(v)) && v !== "" && v != null ? Number(v) : fallback);

/** Catalogue + delivery settings from the admin panel (same data the app shows), or the built-in list. */
export async function getStore(): Promise<Store> {
  const data = await adminGet<ContentPayload>("/content");
  const live = (data?.products ?? []).map((p) => ({ ...p, id: String(p.id) }));
  return {
    products: live.length ? live : fallback,
    checkout: live.length > 0,
    freeDeliveryAbove: num(data?.settings?.["store.freeDeliveryAbove"], 499),
    deliveryCharge: num(data?.settings?.["store.deliveryCharge"], 49),
  };
}

/** Category order on the page; any category not listed goes last. */
export const categoryOrder = ["Combos", "Meal Shakes", "Protein", "Energy Drinks"];
