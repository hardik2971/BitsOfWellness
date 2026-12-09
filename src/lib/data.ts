/**
 * Placeholder content. Replace names, numbers, stories and articles with your own
 * verified data before going live.
 */

export const stats = [
  { value: "800+", label: "Coaches" },
  { value: "99.3%", label: "Satisfaction Rate" },
  { value: "2 Lakh+", label: "Users Globally" },
  { value: "70+", label: "Countries Served Globally" },
  { value: "1.2 Cr+", label: "Lives Impacted" },
];

export type Plan = {
  months: number;
  recommended?: boolean;
  features: { label: string; included: boolean }[];
};

const featureList = [
  "Dedicated Diet Coach",
  "9-Hour Dedicated Coach Support",
  "Personalised Diet Plan",
  "Free Health Assessment Test on App",
  "Dedicated Customer Support",
  "Live Sessions Coach for 1 month",
  "100+ DIY Videos Across Workout Formats on App",
  "Exclusive Content for Skin & Hair Care",
  "Habit Building / Stress Therapist Sessions",
  "Pause Facility (60 Days)",
];

const included = (n: number) => featureList.map((label, i) => ({ label, included: i < n }));

export const plans: Plan[] = [
  { months: 3, features: included(5) },
  { months: 6, features: included(7) },
  { months: 9, recommended: true, features: included(10) },
  { months: 12, features: included(10) },
];

export type Faq = { q: string; a: string };

export const generalFaqs: Faq[] = [
  {
    q: "Why should I choose us over dietitians or fitness platforms?",
    a: "You get a certified coach, a personalised plan built around the home-cooked food you already eat, daily check-ins on the app and access to specialists for PCOD, thyroid and diabetes — all in one place instead of juggling separate services.",
  },
  {
    q: "Will a plan cure my health concern? Will I be off medications?",
    a: "Our plans are designed to support medical treatment, not replace it. Many clients see improved markers, but any change to medication must be decided by your doctor.",
  },
  {
    q: "Can I choose my coach?",
    a: "Yes. After your first consultation you can request a coach based on language, specialisation or schedule, and you can ask to switch at any time.",
  },
  {
    q: "Are your coaches qualified?",
    a: "Every coach holds a recognised degree in nutrition or dietetics, and goes through internal training and regular case reviews with senior clinical nutritionists.",
  },
  {
    q: "Can you give me a sample diet?",
    a: "Yes — book a free consultation and your coach will share a sample day of meals based on your preferences, routine and health goals.",
  },
];

export const pricingFaqs: Faq[] = [
  {
    q: "How much do the paid plans cost?",
    a: "Pricing depends on plan length and your health goals. Three and six month plans suit most people losing 6–12 kg; nine and twelve month plans are better for larger goals or lifestyle conditions. Book a consultation to get an exact quote.",
  },
  {
    q: "Are paid plans worth the money?",
    a: "Paid plans include a dedicated coach, weekly plan updates, accountability and specialist support. Most clients find the structure is what finally makes results last.",
  },
  {
    q: "Would my plan incorporate the guidelines provided by my doctor?",
    a: "Yes. Share your prescriptions and reports, and your coach will build your plan around your doctor's guidance.",
  },
  { q: "What does the plan include?", a: "A personalised diet plan, a dedicated coach, app access, workout videos and regular progress reviews." },
  {
    q: "Are the plans safe?",
    a: "Yes. Plans avoid crash dieting and starvation, and are built on balanced home-cooked meals. Shakes and supplements are optional — your coach only suggests them if they suit you.",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMins: number;
  views: number;
  author: { name: string; role: string };
  reviewer?: { name: string; role: string };
  tone: "peach" | "mint" | "sand" | "rose";
  /** Cover photo in /public/images */
  image: string;
  sections: { heading: string; body: string[]; list?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "why-some-foods-are-almost-impossible-to-stop-eating",
    image: "/images/blog-junk-food.webp",
    title: "Why Some Foods Are Almost Impossible to Stop Eating",
    excerpt: "The science of hyper-palatable foods, and practical swaps that help you stay in control without giving up the foods you love.",
    category: "Nutrition",
    date: "2026-09-25",
    readMins: 5,
    views: 82,
    author: { name: "Sonali Khatu", role: "Health & Wellness" },
    tone: "peach",
    sections: [
      {
        heading: "What makes a food hard to put down",
        body: [
          "Many packaged snacks combine fat, sugar and salt in ratios rarely found in whole foods. This combination lights up the brain's reward system and delays the signals that tell you you're full.",
        ],
      },
      {
        heading: "Simple swaps that work",
        body: ["You don't need to ban anything. Small changes keep cravings manageable:"],
        list: [
          "Pre-portion snacks into small bowls instead of eating from the pack",
          "Pair carbs with protein — roasted chana with fruit, curd with poha",
          "Keep trigger foods out of sight and healthy options at eye level",
          "Eat regular meals so you never reach the evening overly hungry",
        ],
      },
    ],
  },
  {
    slug: "low-energy-syndrome-the-health-problem-nobody-talks-about",
    image: "/images/blog-low-energy.webp",
    title: "The New Health Problem Nobody Talks About: Low Energy Syndrome",
    excerpt: "Constantly tired even after sleeping well? Here's how under-eating, poor sleep and stress combine — and how to fix it.",
    category: "Lifestyle",
    date: "2026-09-21",
    readMins: 5,
    views: 150,
    author: { name: "Sonali Khatu", role: "Health & Wellness" },
    tone: "mint",
    sections: [
      {
        heading: "Signs you're running on empty",
        body: ["Low energy syndrome shows up quietly. Watch for these patterns:"],
        list: ["Afternoon crashes", "Craving sugar or caffeine to keep going", "Poor recovery after workouts", "Feeling cold or irritable often"],
      },
      {
        heading: "How to rebuild your energy",
        body: [
          "Eat enough protein at every meal, go to bed at a consistent time and get 10 minutes of morning daylight. If fatigue lasts more than a few weeks, get your iron, B12, vitamin D and thyroid checked.",
        ],
      },
    ],
  },
  {
    slug: "korean-cucumber-salad-recipe",
    image: "/images/blog-cucumber-salad.webp",
    title: "Korean Cucumber Salad Recipe: Spicy, Crunchy & Easy",
    excerpt: "A 10-minute, 80-calorie side dish that's crunchy, tangy and perfect with any Indian meal.",
    category: "Recipes",
    date: "2026-09-16",
    readMins: 2,
    views: 200,
    author: { name: "Srishti Sharma", role: "Recipes & Diet Plans" },
    tone: "sand",
    sections: [
      {
        heading: "Ingredients",
        body: ["Serves two."],
        list: ["2 cucumbers, smashed and cut", "1 tsp rice vinegar or lemon juice", "1 tsp soy sauce", "½ tsp chilli flakes", "1 tsp toasted sesame seeds", "1 small garlic clove, grated"],
      },
      {
        heading: "Method",
        body: ["Salt the cucumbers for 5 minutes and drain. Mix the remaining ingredients, toss with the cucumbers and serve chilled."],
      },
    ],
  },
  {
    slug: "female-hormonal-balancing-foods",
    image: "/images/blog-hormonal-foods.webp",
    title: "Female Hormonal Balancing Foods: What Women Should Eat",
    excerpt: "Seeds, fibre, healthy fats and protein — a practical guide to eating for balanced hormones at every life stage.",
    category: "Women's Health",
    date: "2026-09-10",
    readMins: 6,
    views: 310,
    author: { name: "Sonali Khatu", role: "Health & Wellness" },
    tone: "rose",
    sections: [
      {
        heading: "Foods to include every day",
        body: ["Focus on whole foods that support steady blood sugar and healthy hormone production:"],
        list: ["Flax, pumpkin and sesame seeds", "Leafy greens and cruciferous vegetables", "Dal, paneer, eggs and curd for protein", "Ghee, nuts and avocado in moderation"],
      },
    ],
  },
  {
    slug: "insulin-plant-for-diabetics",
    image: "/images/blog-insulin-plant.webp",
    title: "The Insulin Plant for Diabetics – Benefits, Risks, and How To Use It",
    excerpt: "What the research says about the insulin plant (Costus igneus), how people use it, and who should avoid it.",
    category: "Diabetes",
    date: "2026-08-28",
    readMins: 4,
    views: 420,
    author: { name: "Srishti Sharma", role: "Diabetes Care" },
    reviewer: { name: "Varleen Kaur", role: "MS Food & Nutrition" },
    tone: "mint",
    sections: [
      {
        heading: "What is the insulin plant?",
        body: ["Costus igneus is a leafy plant traditionally chewed to help manage blood sugar. Early studies are promising, but evidence in humans is limited."],
      },
      {
        heading: "Use it safely",
        body: ["Never replace prescribed medicines with herbal remedies. Talk to your doctor first, especially if you take insulin or sulfonylureas."],
      },
    ],
  },
  {
    slug: "ayurvedic-treatment-for-pcos",
    image: "/images/blog-ayurveda-pcos.webp",
    title: "Ayurvedic Treatment For PCOS – Best Natural Remedies To Heal Yourself",
    excerpt: "Lifestyle-first Ayurvedic practices that complement medical care for PCOS: food, movement, sleep and stress.",
    category: "PCOD/PCOS",
    date: "2026-08-20",
    readMins: 5,
    views: 510,
    author: { name: "Sonali Khatu", role: "Women's Health" },
    tone: "peach",
    sections: [
      {
        heading: "Daily habits that help",
        body: ["Ayurveda emphasises routine. These habits also have modern evidence behind them:"],
        list: ["Eat meals at fixed times", "Walk for 20 minutes after lunch and dinner", "Sleep before 11 pm", "Practise 10 minutes of breathing or yoga"],
      },
    ],
  },
  {
    slug: "is-tamarind-good-for-diabetes",
    image: "/images/blog-tamarind.webp",
    title: "Is Tamarind Good For Diabetes? Discover The Truth",
    excerpt: "Tamarind is tangy, fibre-rich and full of antioxidants — but portion size matters. Here's how to enjoy it safely.",
    category: "Diabetes",
    date: "2026-08-12",
    readMins: 3,
    views: 260,
    author: { name: "Srishti Sharma", role: "Diabetes Care" },
    tone: "sand",
    sections: [
      {
        heading: "The short answer",
        body: ["Small amounts of tamarind in sambhar or rasam are fine for most people with diabetes. Avoid sweetened tamarind chutneys and candies."],
      },
    ],
  },
  {
    slug: "summer-diet-plan-for-weight-loss",
    image: "/images/blog-summer-diet.webp",
    title: "Summer Diet Plan for Weight Loss",
    excerpt: "Hydrating, cooling Indian meals to keep you light, energetic and on track through the hottest months.",
    category: "Weight Loss",
    date: "2026-07-30",
    readMins: 6,
    views: 890,
    author: { name: "Sonali Khatu", role: "Weight Loss" },
    tone: "mint",
    sections: [
      {
        heading: "Build every summer plate like this",
        body: ["Half vegetables, a quarter protein and a quarter whole grains — with curd, buttermilk or a seasonal fruit on the side."],
        list: ["Breakfast: moong dal chilla with mint chutney", "Lunch: jowar roti, lauki sabzi, dal and salad", "Snack: watermelon or chaas", "Dinner: paneer tikka with sautéed vegetables"],
      },
    ],
  },
];

export type Story = {
  slug: string;
  name: string;
  city: string;
  lost: string;
  days: number;
  title: string;
  excerpt: string;
  date: string;
  author: { name: string; role: string };
  reviewer?: { name: string; role: string };
  sections: { heading: string; body: string[]; list?: string[] }[];
  quote?: string;
  /**
   * The member's own before/after photos, shared with written consent, e.g.
   * "/images/stories/khushboo-before.webp". Never use stock or AI images here:
   * transformation photos must be real. Until set, a neutral placeholder shows.
   */
  beforePhoto?: string;
  afterPhoto?: string;
  /** Illustrative scene (food/kitchen, no people) shown until real before/after photos are added. */
  scene?: string;
};

export const stories: Story[] = [
  {
    slug: "khushboo-lost-14-kg-in-90-days",
    name: "Khushboo",
    city: "Delhi",
    lost: "14 Kg",
    days: 90,
    title: "Khushboo Lost 14 Kg In 90 Days",
    excerpt: "Tired of crash diets, Khushboo found a plan built on home food — and lost 14 kg in three months.",
    date: "2025-07-01",
    author: { name: "Sonali Khatu", role: "Health & Wellness" },
    quote:
      "I used to think weight loss meant punishment, no food, no fun, just gym and stress. This changed everything. They helped me create balance. I eat better, think better, and finally feel proud of myself.",
    sections: [
      {
        heading: "Choosing Herself Was The First Step",
        body: [
          "For Khushboo, it wasn't just about the weight. She was tired physically, mentally and emotionally. Every day felt like a battle with low energy, junk food cravings and a general feeling of being stuck in her own body.",
          "She had tried it all: fad weight loss diets, short-term detoxes, skipping meals, hoping something would click. But nothing ever stuck. Before joining, Khushboo's days looked like this:",
        ],
        list: ["Unplanned, unhealthy meals", "Constant cravings and energy dips", "Emotional snacking during stress", "No clear direction or structure"],
      },
      {
        heading: "The Turning Point: One Decision That Changed It All",
        body: ["Once Khushboo committed, things started falling into place."],
        list: [
          "She followed an Indian diet made from ingredients she already used at home",
          "She stayed connected with her coach for constant motivation",
          "She began noticing not just weight loss, but mental clarity and emotional balance",
        ],
      },
      {
        heading: "After 90 Days: Choosing Herself Was the First Step to Real Change",
        body: ["In just 3 months, Khushboo lost 14 kilos. More importantly, she broke free from old habits, emotional eating and self-doubt. Here's what worked for her:"],
        list: [
          "A diet that suited her body and didn't feel restrictive",
          "Regular check-ins and daily motivation",
          "Mindset coaching to stay focused and positive",
          "No starvation, no over-exercising — just real food and a real plan",
        ],
      },
    ],
  },
  {
    slug: "jaspreet-lost-13-kgs",
    name: "Jaspreet",
    city: "Chandigarh",
    lost: "13 Kg",
    days: 55,
    title: "Weight Loss Success Story of Jaspreet Who Lost 13 Kgs",
    excerpt: "A busy travel schedule, no time to cook — and still 13 kg down in 55 days without supplements.",
    date: "2025-07-01",
    author: { name: "Srishti Sharma", role: "Weight Loss, Health Tips & Diet Plans" },
    reviewer: { name: "Varleen Kaur", role: "MS Food & Nutrition" },
    sections: [
      {
        heading: "Weight Loss Transformation Journey",
        body: [
          "Jaspreet has a job that includes a lot of travel, and she hardly gets time to cook or prepare things for herself. She was looking for easy cooking and meals she could have from outside, so all her diets were customised accordingly.",
          "After following a customised diet plan for just 55 days, Jaspreet lost 13 kgs without any supplements or medicines.",
        ],
      },
      {
        heading: "Challenges In Her Weight Loss Journey",
        body: [
          "Jaspreet had lost weight several times in the past and every time it bounced back. Her dietitian worked on her lifestyle changes and prepared a plan that was also good for her skin and hair.",
        ],
      },
      {
        heading: "Significant Results",
        body: ["There are a few impeccable changes she experienced during her journey:"],
        list: [
          "Regained confidence — she now feels confident in public",
          "Weight management — she has maintained her weight with no sign of bounce-back",
        ],
      },
    ],
  },
  {
    slug: "rajat-lost-19-kg",
    name: "Rajat",
    city: "Pune",
    lost: "19 Kg",
    days: 150,
    title: "Rajat Lost 19 Kg In 5 Months",
    excerpt: "Late-night work and takeout had become routine. A structured plan helped Rajat lose 19 kg and reverse fatty liver.",
    date: "2025-06-12",
    author: { name: "Sonali Khatu", role: "Health & Wellness" },
    sections: [
      {
        heading: "Where it started",
        body: ["Rajat's reports showed grade 1 fatty liver and borderline cholesterol. His coach focused on meal timing and protein at every meal."],
      },
      {
        heading: "The result",
        body: ["19 kg lost in 150 days, normal liver enzymes and a routine he still follows today."],
      },
    ],
  },
  {
    slug: "priya-lost-21-kg",
    name: "Priya",
    city: "Bangalore",
    lost: "21 Kg",
    days: 180,
    title: "Priya Lost 21 Kg In 6 Months With PCOS",
    excerpt: "Managing PCOS made every diet harder. A plan built around hormones helped Priya lose 21 kg and regulate her cycle.",
    date: "2025-05-20",
    author: { name: "Srishti Sharma", role: "Women's Health" },
    sections: [
      { heading: "Eating for PCOS", body: ["Her plan balanced carbs with protein and fibre, and added seed cycling and daily walks."] },
      { heading: "What changed", body: ["21 kg lost, regular periods within four months and far fewer sugar cravings."] },
    ],
  },
];

export type Expert = {
  name: string;
  role: string;
  creds?: string;
  tone: "peach" | "mint" | "sand" | "rose" | "dusk";
  /** Set when the expert comes from the admin panel: profile page at /experts/<slug>. */
  slug?: string;
  image?: string;
  bio?: string;
  years?: number;
  category?: string;
};

export const experts: Expert[] = [
  { name: "Dr. Arpit Gupta", role: "Doctor", creds: "MBBS, MD, FNIC, Gurgaon", tone: "mint" },
  { name: "Dr. Rishi Mangat", role: "Doctor", creds: "MBBS, Ex-Director (Apollo)", tone: "peach" },
  { name: "Dr. Shubhi Gupta", role: "Doctor", creds: "MBBS, MD(OBS & GYNAE), Ex-SR AIIMS", tone: "sand" },
  { name: "Dr. Tanya Chawla", role: "Doctor", creds: "MBBS, DGO, DNB(OBGYN), MNAMS", tone: "rose" },
  { name: "Manpreet Kaur", role: "Weight Management Expert", creds: "M.Sc. Food & Nutrition, 8+ years", tone: "peach" },
  { name: "Jannat Sidhu", role: "Assistant Manager", creds: "M.Sc. Clinical Nutrition", tone: "dusk" },
  { name: "Shraddha Abrol", role: "Disease Management Expert", creds: "M.Sc. Dietetics, CDE", tone: "mint" },
  { name: "Gurpreet Kaur", role: "Weight Management Expert", creds: "M.Sc. Nutrition, 6+ years", tone: "sand" },
];

export const testimonials = [
  { name: "Aditya Kulkarni", text: "It has been a good one and a half month journey so far with my dietitian. I feel lighter and far more energetic." },
  { name: "Rahul Arora", text: "I have joined three and a half months ago and I have already lost 11 kg eating normal home food." },
  { name: "Manpreet Verma", text: "My journey with the team is really awesome. I have lost 6.5 kg in a span of 18 days with zero cravings." },
  { name: "Bhumika Rawat", text: "It's been a great and healthy journey. I have lost 7 kg in 35 days and my PCOD symptoms have eased." },
  { name: "Mehak Chaudhary", text: "My journey has been really awesome. I have lost 8 kg in almost 3 months and my skin has improved too." },
  { name: "Param Sidhu", text: "My journey has been wonderful. My dietitian is very friendly and always available when I need help." },
  { name: "Nandini Sharma", text: "I joined almost a month back and have lost 4 kg. The meal plans are simple and easy to follow." },
  { name: "Tushar Chawla", text: "Great support and practical plans. Lost 9 kg without skipping my favourite foods on weekends." },
];

/**
 * Members shown on the home page "face wall". Placeholder content: replace with
 * real, consented member quotes. Add `photo: "/images/members/name.webp"` once you
 * have the member's own photo and permission; until then an initials tile is shown.
 */
export type Member = {
  name: string;
  city: string;
  program: "Weight loss" | "PCOS" | "Diabetes" | "Thyroid" | "Personal training";
  result: string;
  quote: string;
  photo?: string;
};

const memberList: Member[] = [
  { name: "Rahul Arora", city: "Delhi", program: "Weight loss", result: "Lost 11 kg in 8 months", quote: "I didn't give up a single thing my mother cooks. I just learned how much of it to put on my plate." },
  { name: "Bhumika Rawat", city: "Dehradun", program: "PCOS", result: "Lost 7 kg in 5 weeks", quote: "My coach built meals around my PCOD, not around a chart. My cycle is regular again and the cravings are gone." },
  { name: "Aditya Kulkarni", city: "Pune", program: "Weight loss", result: "Member for 6 weeks", quote: "Six weeks in and I feel lighter and far more energetic. The poha stayed, the second helping went." },
  { name: "Manpreet Verma", city: "Ludhiana", program: "Weight loss", result: "Lost 6.5 kg in 3 weeks", quote: "Protein at every meal changed everything. I stopped raiding the biscuit tin at 5 pm." },
  { name: "Mehak Chaudhary", city: "Chandigarh", program: "PCOS", result: "Lost 8 kg in 3 months", quote: "I lost 8 kg and my skin cleared up. I honestly didn't expect the second part." },
  { name: "Param Sidhu", city: "Amritsar", program: "Personal training", result: "Lost 9 kg in 4 months", quote: "My trainer and dietitian actually talk to each other. The workouts and the food finally make sense together." },
  { name: "Nandini Sharma", city: "Jaipur", program: "Weight loss", result: "Lost 4 kg in 1 month", quote: "The plans are simple. Dal, sabzi, roti. I cook one meal for the whole family now." },
  { name: "Tushar Chawla", city: "Gurugram", program: "Weight loss", result: "Lost 9 kg in 4 months", quote: "Weekends aren't off-limits. My coach just plans around the Saturday biryani." },
  { name: "Kavya Iyer", city: "Chennai", program: "Diabetes", result: "Member for 7 months", quote: "Idli and dosa are still on my plate. What changed is what goes with them and when I eat." },
  { name: "Sanjay Mehta", city: "Ahmedabad", program: "Diabetes", result: "Lost 10 kg in 6 months", quote: "My doctor and my coach worked from the same reports. I finally understood what my numbers meant." },
  { name: "Ritu Bansal", city: "Lucknow", program: "Thyroid", result: "Lost 6 kg in 4 months", quote: "With hypothyroidism every diet failed. Planning meals around my tablet timing made the difference." },
  { name: "Arjun Nair", city: "Kochi", program: "Weight loss", result: "Lost 14 kg in 7 months", quote: "Kerala meals, coconut and all. Portion sizes were the whole secret." },
  { name: "Sneha Patil", city: "Nagpur", program: "PCOS", result: "Lost 9 kg in 5 months", quote: "Seed cycling sounded silly until I tried it with a coach who explained why." },
  { name: "Vikram Singh", city: "Jodhpur", program: "Personal training", result: "Member for 5 months", quote: "Three sessions a week at home with a mat and two dumbbells. My back pain is gone." },
  { name: "Ananya Das", city: "Kolkata", program: "Weight loss", result: "Lost 8 kg in 4 months", quote: "Fish curry and rice twice a week, still losing weight. My coach never once said no to Bengali food." },
  { name: "Rohit Gupta", city: "Indore", program: "Weight loss", result: "Lost 12 kg in 6 months", quote: "Poha, jalebi Sundays included. I learned balance, not punishment." },
  { name: "Farah Khan", city: "Hyderabad", program: "Thyroid", result: "Member for 9 months", quote: "My energy is back. I used to nap every afternoon and now I walk every evening instead." },
  { name: "Deepak Rao", city: "Bengaluru", program: "Diabetes", result: "Lost 7 kg in 5 months", quote: "Ragi mudde replaced half my rice. Small swaps, big change in my morning readings." },
  { name: "Pooja Joshi", city: "Mumbai", program: "Weight loss", result: "Lost 10 kg in 5 months", quote: "Busy job, no time to cook. My plan worked with office canteen food and dabbas." },
  { name: "Harsh Vardhan", city: "Noida", program: "Personal training", result: "Lost 11 kg in 6 months", quote: "My trainer kept me honest on the days I wanted to skip. That accountability is what I paid for." },
  { name: "Isha Malhotra", city: "Delhi", program: "PCOS", result: "Lost 6 kg in 3 months", quote: "I stopped feeling guilty about food. That alone was worth it." },
  { name: "Suresh Pillai", city: "Thiruvananthapuram", program: "Diabetes", result: "Member for 1 year", quote: "At 58 I thought it was too late. My coach proved me wrong, one plate at a time." },
  { name: "Neha Agarwal", city: "Kanpur", program: "Weight loss", result: "Lost 13 kg in 7 months", quote: "Post-pregnancy weight felt impossible. Home food and a patient coach did it." },
  { name: "Aman Sethi", city: "Mohali", program: "Weight loss", result: "Lost 9 kg in 3 months", quote: "Parathas stayed. Butter on top didn't. That's honestly most of the story." },
  { name: "Lakshmi Reddy", city: "Vijayawada", program: "Thyroid", result: "Lost 5 kg in 3 months", quote: "My coach checked my reports every month and adjusted the plan. I never felt alone in it." },
  { name: "Karan Bhatia", city: "Mumbai", program: "Personal training", result: "Member for 4 months", quote: "Stronger, leaner and I actually look forward to sessions now." },
  { name: "Divya Menon", city: "Coimbatore", program: "PCOS", result: "Lost 7 kg in 4 months", quote: "Finally a plan that understood PCOS isn't just about eating less." },
  { name: "Nikhil Jain", city: "Surat", program: "Weight loss", result: "Lost 15 kg in 8 months", quote: "Jain food, no onion or garlic, and still a full plan. I didn't think anyone would bother." },
  { name: "Meera Krishnan", city: "Madurai", program: "Diabetes", result: "Lost 6 kg in 4 months", quote: "My coach taught me to pair every rice meal with dal and vegetables. My sugar stopped swinging after lunch." },
  { name: "Gaurav Saxena", city: "Bhopal", program: "Weight loss", result: "Lost 12 kg in 6 months", quote: "Late dinners were my problem. Moving the meal an hour earlier did more than any diet I tried before." },
  { name: "Simran Kaur", city: "Jalandhar", program: "PCOS", result: "Lost 8 kg in 5 months", quote: "No one had ever explained PCOS to me in simple words. My coach did, and then built a plan around it." },
  { name: "Abdul Rahman", city: "Mangaluru", program: "Personal training", result: "Member for 6 months", quote: "Training at home before Fajr fits my day perfectly. My trainer planned around Ramadan too." },
  { name: "Tanvi Deshmukh", city: "Nashik", program: "Thyroid", result: "Lost 5 kg in 4 months", quote: "I finally understood why breakfast timing mattered with my thyroid tablet. Small change, big difference." },
  { name: "Rajesh Yadav", city: "Patna", program: "Diabetes", result: "Lost 8 kg in 6 months", quote: "Litti chokha is still on the menu. My coach just showed me how much and what to eat with it." },
  { name: "Priyanka Sen", city: "Guwahati", program: "Weight loss", result: "Lost 7 kg in 3 months", quote: "Fish, rice and greens, the way we eat at home. I lost weight without cooking separately." },
  { name: "Siddharth Kapoor", city: "Delhi", program: "Personal training", result: "Lost 10 kg in 5 months", quote: "Nutrition plus training from the same team. That combination is what finally worked for me." },
  { name: "Asha Thomas", city: "Kottayam", program: "Weight loss", result: "Lost 9 kg in 5 months", quote: "Appam and stew on Sundays, balanced plates the rest of the week. I never felt deprived." },
];

/**
 * Portraits live in /public/images/members/<first-last>.webp. The current files
 * are AI-generated illustrations (Higgsfield) — replace each with the member's own
 * consented photo, then set `illustrativeMemberPhotos` to false.
 */
export const illustrativeMemberPhotos = true;

export const members: Member[] = memberList.map((m) => ({
  ...m,
  photo: m.photo ?? `/images/members/${m.name.toLowerCase().replace(/[^a-z]+/g, "-")}.webp`,
}));

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
export function getStory(slug: string) {
  return stories.find((s) => s.slug === slug);
}
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
