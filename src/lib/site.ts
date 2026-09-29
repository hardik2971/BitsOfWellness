/**
 * Central brand + site configuration.
 * Change the brand name, contact details and URL here — every page, meta tag,
 * JSON-LD block, sitemap and manifest reads from this file.
 */
export const site = {
  name: "Bites Of Wellness",
  legalName: "Bites Of Wellness Pvt. Ltd.",
  tagline: "Get fit with the easiest weight loss journey planned by certified experts.",
  description:
    "Bites Of Wellness is an online weight loss and nutrition platform. Get personalised diet plans with home-cooked Indian food, 1:1 certified coaches, PCOD, thyroid and diabetes care, and science-backed tools like BMI and macro calculators.",
  // Set NEXT_PUBLIC_SITE_URL to your real domain in production.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bitesofwellness.example",
  locale: "en_IN",
  logo: "/main-logo.png",
  logoWidth: 483,
  logoHeight: 208,
  // Placeholder contact details — replace with your own.
  phone: "+91 90000 00000",
  phoneHref: "tel:+919000000000",
  whatsappHref: "https://wa.me/919000000000",
  email: "hello@bitesofwellness.example",
  // Your Instagram username (without @). Override with NEXT_PUBLIC_INSTAGRAM_USERNAME.
  instagramHandle: `@${process.env.NEXT_PUBLIC_INSTAGRAM_USERNAME ?? "bitesofwellness"}`,
  social: {
    facebook: "https://www.facebook.com/",
    instagram: `https://www.instagram.com/${process.env.NEXT_PUBLIC_INSTAGRAM_USERNAME ?? "bitesofwellness"}/`,
    youtube: "https://www.youtube.com/",
    linkedin: "https://www.linkedin.com/",
  },
  appStore: "https://www.apple.com/app-store/",
  playStore: "https://play.google.com/store",
} as const;

/** `external: true` opens the link in a new tab (target="_blank"). */
export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  children?: { label: string; href: string }[];
};

export const mainNav: NavItem[] = [
  { label: "Weight Loss", href: "/weight-loss" },
  { label: "Fat to Fit Journey", href: "/fat-to-fit" },
  {
    label: "Offerings",
    href: "/programs",
    children: [
      { label: "Weight Management", href: "/programs#weight-management" },
      { label: "Disease Management", href: "/programs#disease-management" },
      { label: "Fitness Checkers", href: "/bmi-calculator" },
      { label: "Personal Training", href: "/personal-training" },
      { label: "Plans & Pricing", href: "/pricing" },
    ],
  },
  {
    label: "Resources",
    href: "/blog",
    children: [
      { label: "Blogs", href: "/blog" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Our Experts", href: "/experts" },
      { label: "Macro Calculator", href: "/fat-to-fit#macro-calculator" },
    ],
  },
  // Placeholder destination — replace with your marketplace URL.
  {
    label: "Marketplace",
    href: "https://marketplace-bitsofwellness.vercel.app",
    external: true,
  },
];
