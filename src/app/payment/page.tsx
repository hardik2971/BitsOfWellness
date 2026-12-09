import type { Metadata } from "next";
import Link from "next/link";
import { adminGet } from "@/lib/admin-api";
import { buttonClass } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Payment status", robots: { index: false } };
export const dynamic = "force-dynamic";

type Status = {
  status: "PENDING" | "PAID" | "FAILED" | "CANCELLED" | "EXPIRED";
  purpose: "PLAN" | "ORDER" | "OTHER";
  description: string;
  amount: number;
  payUrl: string | null;
  invoiceNo: string | null;
  invoiceUrl: string | null;
  subscription: { planName: string; startDate: string; endDate: string | null } | null;
};

const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

/** Razorpay sends customers here after paying. The admin re-checks with Razorpay before answering. */
export default async function PaymentPage({ searchParams }: PageProps<"/payment">) {
  const ref = (await searchParams).ref;
  const p = typeof ref === "string" && /^[A-Za-z0-9_-]{16}$/.test(ref) ? await adminGet<Status>(`/payments/${ref}`, 0) : null;

  return (
    <section className="bg-leaf-200 py-16 sm:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-lg rounded-[var(--radius-photo)] bg-white p-8 text-center shadow-card sm:p-10">
          {!p ? (
            <>
              <h1 className="display-sm text-ink">We couldn&apos;t find that payment</h1>
              <p className="mt-3 text-[16px] leading-7 text-ink-2">
                If money left your account, contact us on <a href={site.whatsappHref} className="font-semibold underline">WhatsApp</a> or call{" "}
                <a href={site.phoneHref} className="font-semibold underline">{site.phone}</a> and we&apos;ll sort it out.
              </p>
            </>
          ) : p.status === "PAID" ? (
            <>
              <span aria-hidden="true" className="inline-flex size-14 items-center justify-center rounded-full bg-leaf-600 text-white">
                <Check className="size-7" />
              </span>
              <h1 className="display-sm mt-5 text-ink">Payment received</h1>
              <p className="mt-3 text-[16px] leading-7 text-ink-2">
                ₹{p.amount.toLocaleString("en-IN")} for {p.description}. Thank you!
              </p>
              {p.subscription ? (
                <p className="mt-2 text-[16px] leading-7 text-ink-2">
                  Your plan runs from <strong>{day(p.subscription.startDate)}</strong>
                  {p.subscription.endDate ? <> to <strong>{day(p.subscription.endDate)}</strong></> : null}. Your coach will call you within 24 hours.
                </p>
              ) : p.purpose === "ORDER" ? (
                <p className="mt-2 text-[16px] leading-7 text-ink-2">Your order is confirmed. We&apos;ll call you before delivery.</p>
              ) : null}
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                {p.invoiceUrl ? (
                  <a href={p.invoiceUrl} className={buttonClass("haldi", "md", "!shadow-none")}>
                    Download invoice {p.invoiceNo}
                  </a>
                ) : null}
                <Link href="/" className={buttonClass("mint", "md", "!shadow-none")}>
                  Back to home
                </Link>
              </div>
            </>
          ) : p.status === "PENDING" ? (
            <>
              <h1 className="display-sm text-ink">Payment not completed</h1>
              <p className="mt-3 text-[16px] leading-7 text-ink-2">
                ₹{p.amount.toLocaleString("en-IN")} for {p.description}. If money left your account, it can take a minute to show. Refresh this page to check again.
              </p>
              {p.payUrl ? (
                <a href={p.payUrl} className={buttonClass("haldi", "md", "mt-7 !shadow-none")}>
                  Try paying again
                </a>
              ) : null}
            </>
          ) : (
            <>
              <h1 className="display-sm text-ink">This payment link has {p.status === "EXPIRED" ? "expired" : "closed"}</h1>
              <p className="mt-3 text-[16px] leading-7 text-ink-2">
                Start again from <Link href="/pricing" className="font-semibold underline">our plans</Link>, or call us on{" "}
                <a href={site.phoneHref} className="font-semibold underline">{site.phone}</a>.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
