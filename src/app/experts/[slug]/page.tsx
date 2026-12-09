import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { absoluteUrl, breadcrumbLd, pageMeta } from "@/lib/seo";
import { getExpert, getExperts } from "@/lib/cms";
import { ContactCta } from "@/components/sections/Common";
import { ExpertCard } from "@/components/sections/Cards";
import { LinkButton } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { JsonLd } from "@/components/seo/JsonLd";

type Params = { params: Promise<{ slug: string }> };

// Profiles are managed in the admin panel (Content → Dietitians).
export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getExperts()).filter((e) => e.slug).map((e) => ({ slug: e.slug! }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const e = await getExpert((await params).slug);
  if (!e) return {};
  return pageMeta({
    title: `${e.name}, ${e.role}`,
    description: (e.bio || `${e.name} is a ${e.role} at ${site.name}.`).slice(0, 160),
    path: `/experts/${e.slug}`,
    keywords: [e.name, e.role, "dietitian", "nutritionist"],
  });
}

export default async function ExpertProfile({ params }: Params) {
  const { slug } = await params;
  const all = await getExperts();
  const e = all.find((x) => x.slug === slug);
  if (!e) notFound();
  const others = all.filter((x) => x.slug && x.slug !== slug).slice(0, 4);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: e.name,
            jobTitle: e.role,
            description: e.bio,
            worksFor: { "@type": "Organization", name: site.name },
            url: absoluteUrl(`/experts/${e.slug}`),
            ...(e.image ? { image: e.image } : {}),
          },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Our Experts", path: "/experts" },
            { name: e.name, path: `/experts/${e.slug}` },
          ]),
        ]}
      />
      <section aria-labelledby="expert-name" className="bg-cream py-14 sm:py-20">
        <div className="container-x grid items-start gap-10 md:grid-cols-[minmax(0,360px)_1fr] md:gap-16">
          <Photo src={e.image} alt={`Portrait of ${e.name}`} tone={e.tone} kind="doctor" className="aspect-[4/5] w-full" rounded="rounded-[var(--radius-photo)]" priority />
          <div>
            <Link href="/experts" className="inline-flex min-h-11 items-center text-sm font-semibold text-muted hover:text-ink">
              ← All experts
            </Link>
            <h1 id="expert-name" className="display-xl mt-2 text-ink">
              {e.name}
            </h1>
            <p className="mt-3 text-lg font-semibold text-leaf-700">{e.role}</p>
            {e.creds ? <p className="mt-1 text-[16px] text-muted">{e.creds}</p> : null}
            {e.years ? <p className="mt-1 text-[16px] text-muted">{e.years}+ years of experience</p> : null}
            {e.bio ? (
              <div className="mt-8 space-y-4 text-[17px] leading-8 text-ink-2">
                {e.bio.split(/\n\s*\n/).map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            ) : null}
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton href="/consultation" variant="haldi" size="lg">
                Book a free consultation
              </LinkButton>
              <LinkButton href="/pricing" variant="outline" size="lg">
                See plans
              </LinkButton>
            </div>
          </div>
        </div>
      </section>
      {others.length ? (
        <section aria-labelledby="more-experts" className="py-16 sm:py-20">
          <div className="container-x">
            <h2 id="more-experts" className="display-lg text-ink">
              More of our team
            </h2>
            <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((o) => (
                <li key={o.slug}>
                  <ExpertCard expert={o} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <ContactCta />
    </>
  );
}
