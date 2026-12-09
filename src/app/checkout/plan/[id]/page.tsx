import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlanCheckout } from "@/components/tools/PlanCheckout";
import { Check } from "@/components/ui/Icons";
import { getShopPlan } from "@/lib/cms";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function PlanCheckoutPage({ params }: PageProps<"/checkout/plan/[id]">) {
  const plan = await getShopPlan(Number((await params).id));
  if (!plan) notFound();
  const off = plan.mrp > plan.price ? Math.round(((plan.mrp - plan.price) / plan.mrp) * 100) : 0;

  return (
    <section className="bg-leaf-200 py-14 sm:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <Link href="/pricing" className="text-sm font-semibold text-ink underline underline-offset-2">
            ← All plans
          </Link>
          <h1 className="display-lg mt-4 text-ink">
            {plan.durationLabel.toLowerCase()} {plan.name}
          </h1>
          <p className="mt-4 flex items-baseline gap-3">
            <span className="display-md text-ink">₹{plan.price.toLocaleString("en-IN")}</span>
            {off ? (
              <>
                <span className="text-lg text-muted line-through">₹{plan.mrp.toLocaleString("en-IN")}</span>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-ink">{off}% off</span>
              </>
            ) : null}
          </p>
          {plan.features.length ? (
            <ul className="mt-8 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-3 text-[16px] leading-6 text-ink-2">
                  <Check className="mt-0.5 size-5 shrink-0 text-leaf-700" />
                  {f}
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-8 text-[15px] leading-7 text-ink-2">
            Your coach calls you within 24 hours of payment to start. Not sure which plan suits you?{" "}
            <Link href="/consultation" className="font-semibold text-ink underline underline-offset-2">
              Book a free consultation
            </Link>{" "}
            first.
          </p>
        </div>
        <div className="self-start rounded-[var(--radius-photo)] bg-white p-6 shadow-card sm:p-10">
          <h2 className="display-sm text-ink">Your details</h2>
          <div className="mt-6">
            <PlanCheckout planId={plan.id} price={plan.price} />
          </div>
        </div>
      </div>
    </section>
  );
}
