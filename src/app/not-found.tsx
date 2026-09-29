import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const links = [
  { href: "/pricing", title: "Plans and pricing", text: "Compare 3, 6, 9 and 12 month coaching plans." },
  { href: "/bmi-calculator", title: "BMI calculator", text: "Check your BMI against the Asian-Indian ranges." },
  { href: "/blog", title: "The journal", text: "Recipes and guides from our nutrition coaches." },
  { href: "/success-stories", title: "Success stories", text: "How members lost weight on home food." },
];

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="bg-cream">
      <div className="container-x grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <p className="text-[15px] font-semibold text-leaf-700">Error 404</p>
          <h1 id="nf-title" className="display-xl mt-3 max-w-[12ch] text-ink">
            This page has gone off the menu
          </h1>
          <p className="lead mt-6 max-w-lg text-muted">
            The link may be old, or the page may have moved. Start again from the home page, or pick one of these.
          </p>
          <div className="mt-9">
            <LinkButton href="/" variant="haldi" size="lg">
              Go to the home page
            </LinkButton>
          </div>

          <ul className="mt-12 divide-y divide-line border-y border-line">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex min-h-16 flex-col justify-center py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <span className="display-sm text-ink group-hover:text-brand-700">{l.title}</span>
                  <span className="mt-1 text-[15px] text-muted sm:mt-0 sm:text-right">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto hidden aspect-square w-full max-w-[460px] overflow-hidden rounded-full lg:block">
          <Image src="/images/healthy-thali.webp" alt="" fill quality={70} sizes="460px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
