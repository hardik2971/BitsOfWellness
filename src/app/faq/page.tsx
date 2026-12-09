import type { Metadata } from "next";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { getFaqGroups } from "@/lib/cms";
import { ContactCta, FaqList, PageHero } from "@/components/sections/Common";
import { LinkButton } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Frequently Asked Questions",
  description: "Answers about our diet plans, coaches, pricing, the app and marketplace orders.",
  path: "/faq",
  keywords: ["diet plan FAQ", "weight loss program questions", "nutritionist FAQ"],
});

// Questions are managed in the admin panel (Website → FAQs).
export const revalidate = 300;

const titles: Record<string, string> = {
  General: "About the program",
  Pricing: "Plans and pricing",
  App: "Using the app",
  Orders: "Orders and delivery",
};

const anchor = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default async function FaqPage() {
  const groups = await getFaqGroups();
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]), faqLd(groups.flatMap((g) => g.faqs))]} />
      <PageHero
        title="Questions, answered"
        intro="Everything people usually ask before and after joining. Can't find yours? Ask us directly."
        actions={
          <LinkButton href="/contact" variant="outline" size="lg">
            Ask a question
          </LinkButton>
        }
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {groups.map((g) => (
            <li key={g.category}>
              <a href={`#${anchor(g.category)}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[15px] font-semibold text-ink ring-1 ring-line hover:bg-leaf-100">
                {titles[g.category] ?? g.category}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>
      {groups.map((g, i) => (
        <section key={g.category} id={anchor(g.category)} aria-labelledby={`${anchor(g.category)}-title`} className={`scroll-mt-24 py-14 sm:py-20 ${i % 2 ? "bg-cream" : ""}`}>
          <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr]">
            <h2 id={`${anchor(g.category)}-title`} className="display-md max-w-[12ch] text-ink">
              {titles[g.category] ?? g.category}
            </h2>
            <FaqList faqs={g.faqs} />
          </div>
        </section>
      ))}
      <ContactCta />
    </>
  );
}
