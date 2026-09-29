import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { Photo } from "@/components/ui/Photo";
import { LinkButton } from "@/components/ui/Button";
import { BulletList, ContactCta, PageHero } from "@/components/sections/Common";
import { AppPromo } from "@/components/sections/Blocks";
import { LeadForm } from "@/components/tools/LeadForm";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Online Personal Training for Men and Women",
  description:
    "Live 1:1 online personal training with certified trainers, planned together with your nutrition coach. Strength workouts for home or the gym, for every fitness level. Book a free fitness consultation.",
  path: "/personal-training",
  keywords: ["online personal trainer", "personal training for women", "personal training for men", "ACE certified trainer India", "strength training online"],
});

const benefits = [
  {
    title: "Everyday things get easier",
    body: "Carrying shopping bags, climbing stairs and lifting a child stop feeling like effort. Strength is what makes the rest of your day lighter.",
  },
  {
    title: "More muscle, better metabolism",
    body: "Muscle uses more energy than fat, even at rest. Pair it with your meal plan and the weight you lose is more likely to stay off.",
  },
  {
    title: "Stronger bones and joints",
    body: "Load-bearing exercise supports bone density, which matters more with every decade, especially for women after 35.",
  },
  {
    title: "Fewer aches and injuries",
    body: "Your trainer corrects your form live, so you build strength around the back, knees and shoulders instead of straining them.",
  },
  {
    title: "Better sleep and mood",
    body: "Many people find they sleep more deeply and feel calmer once regular training becomes a habit.",
  },
];

const journey = [
  { title: "Tell us about you", body: "Fill in the short form below. A fitness counsellor calls you within 24 hours." },
  { title: "Set your goal", body: "On a free call, agree what you want: lose fat, get stronger, ease back pain or train for an event." },
  { title: "Choose your plan", body: "Pick a plan length. You're matched with a trainer and a nutritionist who suit your goal and schedule." },
  { title: "Live fitness assessment", body: "Your trainer checks your mobility, strength and posture on video before planning a single workout." },
  { title: "Train together", body: "Live 1:1 sessions on alternate days, with meals planned to match how hard you train." },
  { title: "Review and progress", body: "Every few weeks you re-test, compare measurements and step up the plan." },
];

/* Placeholder client details. Replace with consented members and their own photos. */
const clients = [
  { name: "Tahseen Alam", about: "35, father of two, Gurgaon", text: "Trains before work in his living room and reached the physique he had wanted for years." },
  { name: "Shruti Jain", about: "40, mother, Mumbai", text: "Combined strength sessions with her meal plan and changed her daily routine for good." },
  { name: "Jaspreet Singh", about: "35, Mohali", text: "Went from no exercise at all to training four days a week in three months." },
];

/* Placeholder trainer details. Replace with your team's real names, photos and credentials. */
const trainers = [
  { name: "Abhijeet Yogi", creds: "ACE CPT, sports nutrition, kettlebell certified. 13+ years, 500+ clients.", tone: "sand" as const },
  { name: "Nishi Mohan", creds: "ACE personal trainer, ACE fitness nutrition, pre- and post-natal certified. 6+ years.", tone: "rose" as const },
  { name: "Karam", creds: "Certified personal trainer, Fitness Master. 13+ years, 500+ clients.", tone: "mint" as const },
  { name: "Rejul Ravi", creds: "CSCS (ISSA), certified personal trainer. 10+ years, 1,000+ clients.", tone: "peach" as const },
];

export default function PersonalTrainingPage() {
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Online Personal Training",
    provider: { "@type": "Organization", name: site.name },
    areaServed: "Worldwide",
    serviceType: "Personal training and nutrition coaching",
  };
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Personal Training", path: "/personal-training" }]), serviceLd]} />

      <PageHero
        tone="forest"
        title="Get stronger at home, with a trainer on your screen"
        intro="Live 1:1 sessions with a certified trainer, planned together with your nutrition coach. For men and women, complete beginners included. All you need is a mat."
        image={{ src: "/images/home-workout.webp", alt: "A man doing push-ups on a green mat in his living room" }}
        actions={
          <>
            <LinkButton href="#get-started" variant="haldi" size="lg">
              Book a free fitness consultation
            </LinkButton>
            <LinkButton
              href="#journey"
              variant="light"
              size="lg"
              className="!bg-transparent !text-white ring-2 ring-white/40 hover:!bg-white/10"
            >
              See how it works
            </LinkButton>
          </>
        }
      />

      {/* Why strength training */}
      <section aria-labelledby="why-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 id="why-title" className="display-lg max-w-[12ch] text-ink">
              Why strength training is worth your time
            </h2>
            <p className="lead mt-5 max-w-md text-muted">
              Walking and yoga are good for you. Adding two or three strength sessions a week is what changes how your
              body looks, feels and ages.
            </p>
          </div>
          <ul className="border-t border-line">
            {benefits.map((b) => (
              <li key={b.title} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <h3 className="display-sm text-ink">{b.title}</h3>
                <p className="text-[16px] leading-7 text-ink-2">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What's different: asymmetric bento */}
      <section aria-labelledby="different-title" className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <h2 id="different-title" className="display-lg max-w-[14ch] text-ink">
            What you get that a gym membership doesn&apos;t
          </h2>
          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            <li className="flex flex-col justify-between gap-10 rounded-[var(--radius-photo)] bg-ink p-8 text-white md:row-span-2 lg:col-span-3 lg:p-10">
              <p aria-hidden="true" className="display-xl text-brand-300">
                1:1
              </p>
              <div>
                <h3 className="display-md max-w-[14ch] text-white">A live session with your trainer, every other day</h3>
                <p className="mt-4 max-w-md text-[16px] leading-7 text-leaf-200">
                  Not a video library. Your trainer watches your form, counts your reps and changes the workout when
                  something hurts or gets too easy.
                </p>
              </div>
            </li>
            <li className="relative min-h-72 overflow-hidden rounded-[var(--radius-photo)] lg:col-span-3">
              <Image
                src="/images/coach-video-call.webp"
                alt="A member taking notes during a video call with her coach"
                fill
                quality={70}
                sizes="(min-width: 1024px) 600px, (min-width: 768px) 46vw, 92vw"
                className="object-cover"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white p-5 sm:inset-x-4 sm:bottom-4">
                <h3 className="text-lg font-semibold text-ink">Your trainer and nutritionist share one plan</h3>
                <p className="mt-1 text-[15px] leading-6 text-ink-2">Meals are adjusted to how hard you train that week.</p>
              </div>
            </li>
            <li className="rounded-[var(--radius-photo)] bg-leaf-200 p-8 lg:col-span-3">
              <h3 className="display-sm text-ink">A mat is enough to start</h3>
              <p className="mt-3 max-w-md text-[16px] leading-7 text-ink-2">
                Workouts are built for your living room. Add dumbbells or take the plan to a gym whenever you&apos;re ready.
              </p>
            </li>
            <li className="rounded-[var(--radius-photo)] border border-line bg-white p-8 lg:col-span-2">
              <h3 className="display-sm text-ink">Certified trainers</h3>
              <p className="mt-3 text-[16px] leading-7 text-ink-2">ACE and ISSA-certified, with pre- and post-natal specialists for women.</p>
            </li>
            <li className="rounded-[var(--radius-photo)] border border-line bg-white p-8 lg:col-span-2">
              <h3 className="display-sm text-ink">Every level</h3>
              <p className="mt-3 text-[16px] leading-7 text-ink-2">Beginner, intermediate or advanced. You start where you actually are.</p>
            </li>
            <li className="rounded-[var(--radius-photo)] bg-brand-100 p-8 md:col-span-2 lg:col-span-2">
              <h3 className="display-sm text-ink">Costs less than a gym and a trainer</h3>
              <p className="mt-3 text-[16px] leading-7 text-ink-2">No travel, no membership fee, no paying for sessions you miss.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* Journey: a real sequence */}
      <section id="journey" aria-labelledby="journey-title" className="scroll-mt-24 bg-ink py-20 text-white sm:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="journey-title" className="display-lg max-w-[12ch] text-white">
              From first call to first session
            </h2>
            <p className="lead max-w-lg text-leaf-200 lg:justify-self-end">
              Six steps, and your trainer is with you from the fourth one onwards.
            </p>
          </div>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {journey.map((s, i) => (
              <li key={s.title} className="border-t border-white/20 pt-6">
                <span aria-hidden="true" className="display-md block text-brand-300">
                  {i + 1}
                </span>
                <h3 className="display-sm mt-3 text-white">{s.title}</h3>
                <p className="mt-2 max-w-sm text-[16px] leading-7 text-leaf-200">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Lead form */}
      <section id="get-started" aria-labelledby="start-title" className="scroll-mt-24 bg-leaf-200 py-20 sm:py-28">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="start-title" className="display-lg max-w-[12ch] text-ink">
              Book a free fitness consultation
            </h2>
            <p className="lead mt-5 max-w-md text-ink-2">
              Leave your details and a fitness counsellor will call you within 24 hours. The call is free, and there&apos;s
              no obligation to join.
            </p>
            <h3 className="display-sm mt-10 text-ink">On the call, we&apos;ll ask about</h3>
            <BulletList
              className="mt-5"
              items={["Your goal and any deadline", "Injuries, pain or medical conditions", "How much time you have each week", "Whether you train at home or a gym"]}
            />
          </div>
          <div className="rounded-[var(--radius-photo)] bg-white p-6 shadow-card sm:p-10">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* Clients */}
      <section aria-labelledby="clients-title" className="py-20 sm:py-28">
        <div className="container-x">
          <h2 id="clients-title" className="display-lg max-w-[13ch] text-ink">
            Members who train with us
          </h2>
          <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {clients.map((c, i) => (
              <li key={c.name} className={i === 1 ? "md:mt-16" : ""}>
                <figure>
                  <div className="grid grid-cols-2 gap-1 overflow-hidden rounded-[var(--radius-photo)]">
                    <div className="relative">
                      <Photo alt={`${c.name} before joining`} kind="fitness" tone="sand" className="aspect-[3/4] w-full" rounded="rounded-none" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">Before</span>
                    </div>
                    <div className="relative">
                      <Photo alt={`${c.name} after training`} kind="fitness" tone="mint" className="aspect-[3/4] w-full" rounded="rounded-none" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">After</span>
                    </div>
                  </div>
                  <figcaption className="mt-5">
                    <span className="display-sm block text-ink">{c.name}</span>
                    <span className="mt-1 block text-sm text-muted">{c.about}</span>
                    <span className="mt-3 block text-[16px] leading-7 text-ink-2">{c.text}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Trainers */}
      <section aria-labelledby="trainers-title" className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="trainers-title" className="display-lg max-w-[12ch] text-ink">
              Trainers who&apos;ve coached hundreds of beginners
            </h2>
            <p className="lead max-w-lg text-muted lg:justify-self-end">
              You can ask for a male or female trainer. You keep the same trainer for your whole plan.
            </p>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
            {trainers.map((t) => (
              <li key={t.name}>
                <figure>
                  <Photo alt={`Portrait of trainer ${t.name}`} kind="fitness" tone={t.tone} className="aspect-[4/5] w-full" rounded="rounded-3xl" />
                  <figcaption className="mt-4">
                    <span className="display-sm block text-ink">{t.name}</span>
                    <span className="mt-1 block text-[15px] leading-6 text-ink-2">{t.creds}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AppPromo />

      <ContactCta />
    </>
  );
}
