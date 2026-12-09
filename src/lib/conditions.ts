import type { Faq } from "@/lib/data";

/**
 * Condition landing pages (/pcos, /diabetes, /thyroid, /gut-health).
 * Wording stays within nutrition coaching: plans support, and never replace, medical care.
 */
export type Condition = {
  slug: "pcos" | "diabetes" | "thyroid" | "gut-health";
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** Who the program is for. */
  forYouIf: string[];
  /** How the plan is built. */
  approach: { title: string; text: string }[];
  /** Foods the plan leans on (Indian kitchen staples). */
  foods: string[];
  /** What the coach tracks with the member. */
  tracks: string[];
  faqs: Faq[];
  /** Related blog post slugs (shown when they exist). */
  articles: string[];
};

export const conditions: Record<Condition["slug"], Condition> = {
  pcos: {
    slug: "pcos",
    name: "PCOS & PCOD",
    metaTitle: "PCOS & PCOD Diet Plan with a Certified Coach",
    metaDescription:
      "A PCOS/PCOD diet plan built on Indian home food: protein-paired carbs, anti-inflammatory foods and daily movement, with a coach and a gynaecologist on our team.",
    keywords: ["PCOS diet plan", "PCOD diet chart Indian", "PCOS weight loss", "PCOS nutritionist"],
    title: "A PCOS plan that works with your hormones, not against them",
    intro:
      "Irregular periods, stubborn weight, acne and sugar cravings often share a root in insulin resistance. Your coach builds meals that keep blood sugar steady — using the food you already cook.",
    image: "/images/blog-hormonal-foods.webp",
    imageAlt: "Seeds, nuts, spinach, avocado and paneer arranged on a table",
    forYouIf: [
      "You have been diagnosed with PCOS or PCOD",
      "Your periods are irregular or you're gaining weight around the waist",
      "You get strong sugar cravings or energy crashes after meals",
      "You want to lose weight without crash diets",
    ],
    approach: [
      { title: "Carbs never travel alone", text: "Every roti, rice or poha is paired with protein and fibre to blunt sugar spikes." },
      { title: "Anti-inflammatory staples", text: "Seeds, nuts, leafy greens, dals and spices like turmeric and cinnamon appear every day." },
      { title: "Movement you'll keep", text: "Walking and simple strength work, set with your coach to fit your routine." },
      { title: "Doctor in the loop", text: "A gynaecologist on our team reviews plans when reports or medication call for it." },
    ],
    foods: ["Moong and masoor dal", "Paneer, tofu, eggs", "Millets (jowar, bajra, ragi)", "Flax, pumpkin and sesame seeds", "Leafy greens and seasonal sabzi", "Curd and buttermilk"],
    tracks: ["Weight and waist every week", "Cycle regularity", "Cravings and energy levels", "Sleep and stress"],
    faqs: [
      { q: "Do I have to give up rice and roti?", a: "No. You keep them in sensible portions, paired with protein and vegetables. Cutting them out completely is rarely needed and hard to sustain." },
      { q: "Will this replace my PCOS medicine?", a: "No. The plan works alongside whatever your doctor prescribes. Never stop or change medicine without your doctor." },
      { q: "Is seed cycling required?", a: "It's optional. Your coach may suggest it as part of a balanced plan, but the foundation is balanced meals, movement and sleep." },
    ],
    articles: ["ayurvedic-treatment-for-pcos", "female-hormonal-balancing-foods"],
  },
  diabetes: {
    slug: "diabetes",
    name: "Diabetes",
    metaTitle: "Diabetes Diet Plan for Type 2 & Prediabetes",
    metaDescription:
      "An Indian diabetes diet plan for type 2 diabetes and prediabetes: low-glycemic grains, meals timed to your medicines and weekly sugar tracking with a coach.",
    keywords: ["diabetes diet plan Indian", "type 2 diabetes diet", "prediabetes diet", "diabetic nutritionist"],
    title: "Steadier sugar readings, still eating Indian food",
    intro:
      "Your coach plans meals around your readings and your medicines, swaps refined carbs for slower ones, and checks your numbers with you every week.",
    image: "/images/program-diabetes.webp",
    imageAlt: "Millet rotis with palak dal, a vegetable sabzi and cucumber-tomato salad",
    forYouIf: [
      "You have type 2 diabetes or prediabetes",
      "Your fasting or post-meal sugar is above target",
      "You want to lose weight safely while on medication",
      "You're confused about which grains and fruits are okay",
    ],
    approach: [
      { title: "Lower-glycemic swaps", text: "Millets, whole grains and dals replace refined flour and white rice where it matters most." },
      { title: "Timing with medicines", text: "Meals and snacks are spaced to match your tablets or insulin, to avoid highs and lows." },
      { title: "Planned snacks", text: "Protein-rich snacks so you're never hungry enough to reach for sweets." },
      { title: "Readings reviewed weekly", text: "Share your glucometer readings and your coach adjusts the plan with you." },
    ],
    foods: ["Jowar, bajra and ragi rotis", "Chana, rajma and sprouts", "Vegetables at every meal", "Curd, paneer and eggs", "Whole fruits in planned portions", "Nuts and roasted chana"],
    tracks: ["Fasting and post-meal sugar", "HbA1c when you test", "Weight and waist", "Energy and hunger between meals"],
    faqs: [
      { q: "Can I eat fruit?", a: "Yes, in planned portions and at the right time, usually with protein or nuts. Your coach tells you which and how much." },
      { q: "Will I be able to stop my medicine?", a: "Only your doctor can decide that. Many members see steadier readings, but medication changes must always be made by your doctor." },
      { q: "What if my sugar goes low?", a: "Your coach plans snacks to prevent dips and will tell you what to keep handy. If you feel unwell, seek medical help immediately." },
    ],
    articles: ["is-tamarind-good-for-diabetes", "insulin-plant-for-diabetics"],
  },
  thyroid: {
    slug: "thyroid",
    name: "Thyroid",
    metaTitle: "Thyroid Diet Plan for Hypothyroidism & Weight Loss",
    metaDescription:
      "A hypothyroidism diet plan with enough protein, iodine and selenium, breakfast planned around your tablet and gentle strength work, with a certified coach.",
    keywords: ["thyroid diet plan", "hypothyroidism diet Indian", "thyroid weight loss", "thyroid nutritionist"],
    title: "Weight loss that respects a slower thyroid",
    intro:
      "Feeling tired and gaining weight easily even on medication? Your coach plans meals and movement that suit a slower metabolism and fit around your tablet.",
    image: "/images/program-thyroid.webp",
    imageAlt: "Eggs, fish, paneer, Brazil nuts, seeds, spinach and salt laid out on a board",
    forYouIf: [
      "You have hypothyroidism or Hashimoto's",
      "You feel tired, cold or sluggish much of the day",
      "Regular diets haven't moved the scale",
      "You want a plan that fits your tablet timing",
    ],
    approach: [
      { title: "Protein every meal", text: "Enough protein to protect muscle and keep you full on fewer calories." },
      { title: "Key nutrients", text: "Iodised salt, selenium-rich foods and zinc sources are built into the week." },
      { title: "Tablet-friendly breakfast", text: "Breakfast is planned for the right gap after your thyroid tablet." },
      { title: "Gentle strength work", text: "Simple strength exercises to support a slower metabolism." },
    ],
    foods: ["Eggs, fish or paneer", "Dals and sprouts", "Iodised salt", "Nuts and seeds", "Seasonal vegetables", "Curd and milk"],
    tracks: ["Weight and waist", "Energy and sleep", "TSH when you test", "Bloating and digestion"],
    faqs: [
      { q: "Do I need to avoid cabbage and cauliflower?", a: "Usually not. Cooked in normal portions they're fine for most people. Your coach will tell you if your situation is different." },
      { q: "Why is weight loss slower with thyroid?", a: "A slower thyroid can lower your energy use. That's why the plan focuses on protein, strength work and consistency rather than very low calories." },
      { q: "Will the plan change my medicine?", a: "No. Your dose is managed by your doctor. The plan is updated when your reports change." },
    ],
    articles: ["female-hormonal-balancing-foods"],
  },
  "gut-health": {
    slug: "gut-health",
    name: "Gut Health & Acidity",
    metaTitle: "Diet Plan for Acidity, Bloating & Gut Health",
    metaDescription:
      "A gentle Indian diet plan for acidity, bloating and constipation: regular meal timing, fibre built up slowly, probiotic foods and trigger tracking with a coach.",
    keywords: ["acidity diet plan", "bloating diet", "gut health diet Indian", "constipation diet"],
    title: "Calmer digestion without bland food",
    intro:
      "Acidity, bloating and constipation are often linked to meal timing, fibre, hydration and stress. Your coach finds your triggers and builds a routine your stomach can rely on.",
    image: "/images/blog-cucumber-salad.webp",
    imageAlt: "A fresh cucumber salad in a bowl",
    forYouIf: [
      "You get acidity or heartburn often",
      "You feel bloated after meals",
      "You're dealing with constipation or irregular digestion",
      "Spicy, oily or late meals leave you uncomfortable",
    ],
    approach: [
      { title: "Regular meal timing", text: "Fixed meal and dinner times, with dinner a few hours before bed." },
      { title: "Fibre, slowly", text: "Fibre and water are built up step by step so your gut can adjust." },
      { title: "Probiotic foods", text: "Curd, buttermilk and fermented foods like idli and dosa batter feature regularly." },
      { title: "Trigger tracking", text: "You log meals and symptoms, and your coach helps spot what sets you off." },
    ],
    foods: ["Curd and buttermilk", "Khichdi and dal-rice", "Cooked seasonal vegetables", "Soaked chia or sabja seeds", "Jeera, ajwain and saunf", "Fruits like papaya and banana"],
    tracks: ["Acidity and bloating days", "Bowel regularity", "Water intake", "Meal and sleep timing"],
    faqs: [
      { q: "Do I need to stop eating spicy food?", a: "Not always. Many people tolerate spice well once timing and portions are sorted. You'll find your own limits with your coach." },
      { q: "When should I see a doctor instead?", a: "See a doctor for severe or persistent pain, vomiting, blood in stool, unexplained weight loss or difficulty swallowing. Coaching doesn't replace medical care." },
      { q: "How soon will I feel better?", a: "It varies. Many people notice changes once meal timing becomes regular, but everyone's gut is different." },
    ],
    articles: ["summer-diet-plan-for-weight-loss"],
  },
};
