import type { Metadata } from "next";
import { site } from "@/lib/site";
import { faqLd, pageMeta } from "@/lib/seo";
import { getFaqs } from "@/lib/cms";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomeHero } from "@/components/home/Hero";
import { PlateMethod } from "@/components/home/PlateMethod";
import { DayOnPlan, Nutrients } from "@/components/home/Nutrition";
import { HowItWorks, ProgramRows, Voices } from "@/components/home/Programs";
import { SuccessStories } from "@/components/home/SuccessStories";
import { InstagramFeed } from "@/components/home/InstagramFeed";
import { ClosingCta, HomeFaq, Journal } from "@/components/home/Closing";

// Re-fetch the Instagram feed at most once an hour.
export const revalidate = 300;

export const metadata: Metadata = pageMeta({
  title: "Indian Diet Plans for Weight Loss, PCOS, Diabetes & Thyroid",
  description: `${site.name} pairs you with a certified nutrition coach who plans around home-cooked Indian food. Personalised diet plans for weight loss, PCOS, diabetes and thyroid. Book a free consultation.`,
  path: "/",
  keywords: [
    "Indian diet plan for weight loss",
    "online nutritionist India",
    "PCOS diet plan",
    "diabetes diet plan Indian",
    "thyroid diet plan",
    "home food weight loss",
  ],
});

export default async function HomePage() {
  const generalFaqs = await getFaqs("General");
  return (
    <>
      <JsonLd data={faqLd(generalFaqs)} />
      <HomeHero />
      <PlateMethod />
      <Nutrients />
      <DayOnPlan />
      <ProgramRows />
      <HowItWorks />
      <Voices />
      <SuccessStories />
      <InstagramFeed />
      <Journal />
      <HomeFaq faqs={generalFaqs} />
      <ClosingCta />
    </>
  );
}
