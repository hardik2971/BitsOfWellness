import Image from "next/image";
import Link from "next/link";
import { mainNav, site } from "@/lib/site";
import { ChevronDown, ExternalLink } from "@/components/ui/Icons";
import { LinkButton } from "@/components/ui/Button";
import { MobileNav } from "./MobileNav";

export function TopBar() {
  return (
    <div className="bg-ink text-leaf-200">
      <div className="container-x flex min-h-10 items-center justify-center gap-3 py-2 text-center text-[13px]">
        <p>
          New season plans are live: save up to <strong className="font-semibold text-white">30%</strong> on 6 and 9 month programs.
        </p>
        <Link href="/pricing" className="hidden font-semibold text-brand-300 underline-offset-4 hover:underline sm:inline">
          See plans
        </Link>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name} home`}>
          <Image
            src={site.logo}
            alt={`${site.name} logo`}
            width={site.logoWidth}
            height={site.logoHeight}
            priority
            sizes="130px"
            className="h-12 w-auto sm:h-[52px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-[15px] font-medium text-ink-2">
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 hover:bg-leaf-100 hover:text-ink"
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                  </Link>
                  <ul className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-card transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-xl px-3 py-2.5 hover:bg-leaf-100">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 hover:bg-leaf-100 hover:text-ink"
                    >
                      {item.label}
                      <ExternalLink className="size-3.5" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href={item.href} className="inline-flex min-h-11 items-center rounded-full px-3.5 hover:bg-leaf-100 hover:text-ink">
                      {item.label}
                    </Link>
                  )}
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LinkButton href="/pricing#book" variant="haldi" size="sm" className="hidden !shadow-none sm:inline-flex">
            Book a free consultation
          </LinkButton>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
