import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { posts } from "@/lib/data";
import { Facebook, Instagram, Linkedin, Youtube } from "@/components/ui/Icons";
import { StoreBadges } from "@/components/sections/StoreBadges";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Programs",
    links: [
      { label: "Weight loss", href: "/weight-loss" },
      { label: "PCOS & PCOD care", href: "/pcos" },
      { label: "Diabetes care", href: "/diabetes" },
      { label: "Thyroid care", href: "/thyroid" },
      { label: "Gut health & acidity", href: "/gut-health" },
      { label: "Personal training", href: "/personal-training" },
      { label: "Plans & pricing", href: "/pricing" },
    ],
  },
  {
    title: "Free tools",
    links: [
      { label: "BMI calculator", href: "/bmi-calculator" },
      { label: "Macro calculator", href: "/fat-to-fit#macro-calculator" },
      { label: "100-day challenge", href: "/fat-to-fit" },
      { label: "Nutrition guides", href: "/fat-to-fit#store" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our experts", href: "/experts" },
      { label: "Success stories", href: "/success-stories" },
      { label: "Journal", href: "/blog" },
      { label: "Join as a coach", href: "/join-as-coach" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  const social = [
    ["Instagram", site.social.instagram, Instagram],
    ["Facebook", site.social.facebook, Facebook],
    ["YouTube", site.social.youtube, Youtube],
    ["LinkedIn", site.social.linkedin, Linkedin],
  ] as const;

  return (
    <footer className="bg-leaf-100 pb-24 md:pb-10">
      <div className="container-x pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" aria-label={`${site.name} home`} className="inline-block">
              <Image src={site.logo} alt={`${site.name} logo`} width={site.logoWidth} height={site.logoHeight} sizes="190px" className="h-20 w-auto" />
            </Link>
            <p className="display-sm mt-6 max-w-sm text-ink">Eat well, the way your family already does.</p>
            <ul className="mt-6 space-y-2 text-[15px] text-ink-2">
              <li>
                <a href={site.phoneHref} className="inline-flex min-h-8 items-center hover:text-brand-700">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-8 items-center hover:text-brand-700">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-[15px] font-bold text-ink">{col.title}</h2>
                <ul className="mt-4 space-y-1 text-[15px] text-muted">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="inline-flex min-h-8 items-center hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="text-[15px] font-bold text-ink">From the journal</h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-snug text-muted">
                {posts.slice(0, 4).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="hover:text-ink">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex items-center gap-2">
            {social.map(([label, href, Icon]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${label}`}
                  className="inline-flex size-11 items-center justify-center rounded-full bg-white text-ink hover:bg-ink hover:text-white"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <StoreBadges />
        </div>

        <div className="mt-8 flex flex-col gap-2 text-[13px] text-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Our plans support, and never replace, advice from your doctor.
          </p>
          <ul className="flex gap-5">
            <li><Link href="/terms" className="hover:text-ink">Terms</Link></li>
            <li><Link href="/privacy" className="hover:text-ink">Privacy</Link></li>
            <li><Link href="/disclaimer" className="hover:text-ink">Disclaimer</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
