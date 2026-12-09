import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { getExperts, getPosts } from "@/lib/cms";
import { LinkButton } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { ContactCta, PageHero, StatsRow } from "@/components/sections/Common";
import { ArticleTeaser } from "@/components/sections/Cards";
import { ExpertsTabs } from "@/components/sections/ExpertsTabs";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Our Experts: Doctors, Dietitians and Health Coaches",
  description:
    "Meet the doctors, clinical nutritionists and weight management coaches behind every Bites Of Wellness plan. See how our coaches are trained, what we value and how to join the team.",
  path: "/experts",
  keywords: ["best dietitians in India", "health coaches", "nutrition experts", "about us"],
});

/* ------------------------------------------------------------------ */
/* Content                                                              */
/* ------------------------------------------------------------------ */

const training = [
  {
    title: "A degree in nutrition or dietetics",
    body: "Every coach holds a recognised degree in nutrition, dietetics or clinical nutrition before they join.",
  },
  {
    title: "Training in how we plan",
    body: "New coaches learn to build plans around Indian home cooking, read blood reports and coach habits, not just hand out meal lists.",
  },
  {
    title: "Supervised first members",
    body: "A senior clinical nutritionist checks a new coach's plans before they reach members.",
  },
  {
    title: "Regular case reviews",
    body: "Coaches review cases with senior nutritionists and our doctors. Members with PCOS, diabetes or thyroid work with a disease management expert.",
  },
];

const values = [
  {
    title: "We plan for the long run",
    body: "We design plans to keep weight off for good, not to hit a number before a wedding and bounce back.",
  },
  {
    title: "We stay close",
    body: "Your coach checks your progress every week and is a message away when a day doesn't go to plan.",
  },
  {
    title: "We follow the science",
    body: "Every plan blends nutrition with behaviour change, so you build a calmer relationship with food.",
  },
  {
    title: "We listen first",
    body: "Your feedback changes your plan. If something isn't working for you, we change it.",
  },
  {
    title: "We're honest with you",
    body: "We tell you what's realistic, what a plan costs and when you need a doctor rather than a diet.",
  },
  {
    title: "We start from empathy",
    body: "Every body and every family kitchen is different. Your plan starts from your life, not a template.",
  },
];

const roles = ["Clinical nutritionists and dietitians", "Certified personal trainers", "Doctors and diabetes educators", "Member support and operations"];

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

// Experts and articles come from the admin panel; refresh at most every 5 minutes.
export const revalidate = 300;

export default async function ExpertsPage() {
  const [experts, posts] = await Promise.all([getExperts(), getPosts()]);
  const doctors = experts.filter((e) => e.role === "Doctor" || e.category === "Doctor");
  const wm = experts.filter((e) => e.role.includes("Weight"));
  const dm = experts.filter((e) => e.role.includes("Disease") || e.role === "Doctor" || e.category === "Doctor");

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Our Experts", path: "/experts" }])} />

      <PageHero
        tone="leaf"
        title="The people who plan your meals"
        intro="Doctors, clinical nutritionists and weight management coaches work as one team on your plan, so the advice on your plate matches the advice on your reports."
        image={{
          src: "/images/healthy-thali.webp",
          alt: "A balanced Indian thali with dal, sabzi, roti, brown rice, salad and curd",
        }}
        actions={
          <>
            <LinkButton href="/pricing#book" variant="haldi" size="lg">
              Book a free consultation
            </LinkButton>
            <LinkButton href="#team" variant="outline" size="lg">
              Meet the team
            </LinkButton>
          </>
        }
      />

      {/* Team */}
      <section id="team" aria-labelledby="team-title" className="py-20 sm:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="team-title" className="display-lg max-w-[12ch] text-ink">
              Meet the team
            </h2>
            <p className="lead max-w-lg text-muted lg:justify-self-end">
              After your first consultation you can ask for a coach by language, specialisation or schedule, and switch
              at any time.
            </p>
          </div>
          <div className="mt-12">
            <ExpertsTabs
              pill
              variant="light"
              tabs={[
                { label: "Everyone", experts },
                { label: "Doctors", experts: doctors },
                { label: "Weight management", experts: wm },
                { label: "Disease management", experts: dm },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Training */}
      <section aria-labelledby="training-title" className="bg-cream py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 id="training-title" className="display-lg max-w-[12ch] text-ink">
              How a coach earns a place on the team
            </h2>
            <p className="lead mt-5 max-w-md text-muted">
              Qualifications get a coach through the door. Training and review keep your plan safe once they&apos;re
              working with you.
            </p>
          </div>
          <ol className="border-b border-ink/15">
            {training.map((t, i) => (
              <li key={t.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ink/15 py-7">
                <span aria-hidden="true" className="display-sm flex size-12 items-center justify-center rounded-full bg-leaf-200 text-ink">
                  {i + 1}
                </span>
                <div>
                  <h3 className="display-sm text-ink">{t.title}</h3>
                  <p className="mt-2 max-w-lg text-[16px] leading-7 text-ink-2">{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stats */}
      <section aria-labelledby="impact-title" className="bg-ink py-20 text-white sm:py-24">
        <div className="container-x">
          <h2 id="impact-title" className="display-md max-w-[20ch] text-white">
            What the team has done so far
          </h2>
          <StatsRow tone="dark" className="mt-12 border-t border-white/15 pt-10" />
        </div>
      </section>

      {/* Articles */}
      <section aria-labelledby="articles-title" className="py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="articles-title" className="display-lg max-w-[13ch] text-ink">
              Written by our experts
            </h2>
            <Link href="/blog" className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700">
              All articles
            </Link>
          </div>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(4, 7).map((p) => (
              <li key={p.slug}>
                <ArticleTeaser post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section id="values" aria-labelledby="values-title" className="bg-leaf-200 py-20 sm:py-28">
        <div className="container-x">
          <h2 id="values-title" className="display-lg max-w-[14ch] text-ink">
            What we hold ourselves to
          </h2>
          <ul className="mt-14 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="border-t border-ink/20 py-7">
                <h3 className="display-sm text-ink">{v.title}</h3>
                <p className="mt-2 text-[16px] leading-7 text-ink-2">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" aria-labelledby="careers-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-20">
          <div>
            <h2 id="careers-title" className="display-lg max-w-[14ch] text-ink">
              Help people eat better at home
            </h2>
            <p className="lead mt-5 max-w-lg text-muted">
              There are no open roles right now. Send us your CV and a line about why this work matters to you, and
              we&apos;ll get in touch when there&apos;s a match.
            </p>
            <LinkButton href="/join-as-coach" variant="dark" className="mt-8">
              Apply to join
            </LinkButton>
          </div>
          <div>
            <h3 className="display-sm text-ink">Who we usually hire</h3>
            <ul className="mt-6 border-b border-line">
              {roles.map((r) => (
                <li key={r} className="border-t border-line py-4 text-[16px] leading-7 text-ink-2">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section aria-labelledby="founder-title" className="bg-cream py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Photo
            alt="Portrait of Arjun Mehta, co-founder"
            kind="person"
            tone="mint"
            className="aspect-[4/5] w-full max-w-md sm:aspect-[4/3] lg:aspect-[4/5]"
            rounded="rounded-[var(--radius-photo)]"
          />
          <div>
            <h2 id="founder-title" className="display-lg max-w-[14ch] text-ink">
              Why Arjun started {site.name}
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-[16px] leading-7 text-ink-2 sm:text-[17px]">
              <p>
                Arjun Mehta struggled with his weight from childhood. He tried program after program, and each one ended
                with the weight coming back.
              </p>
              <p>
                He left his corporate job to study for a master&apos;s in nutrition, worked with hospitals and fitness
                centres, and then coached people on his own. {site.name} grew out of that work: plans built on the
                food people already eat, with a coach who stays with them.
              </p>
            </div>
            <LinkButton href="/fat-to-fit" variant="dark" className="mt-8">
              Follow Arjun&apos;s 100-day challenge
            </LinkButton>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
