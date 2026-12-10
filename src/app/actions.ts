"use server";

import { headers } from "next/headers";
import { AdminApiError, adminPost } from "@/lib/admin-api";

/**
 * Server actions behind every website form. Each one forwards to the admin panel's
 * /api/v1 (the same endpoints the mobile app uses), so website orders, bookings,
 * sign-ups and comments show up in the admin panel next to app activity.
 */

export type ActionResult<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

const PHONE = /^[6-9]\d{9}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const str = (v: FormDataEntryValue | null | undefined, max = 500) => String(v ?? "").trim().slice(0, max);

/** Hidden "website" field: humans leave it empty, simple bots fill it in. */
const isBot = (form: FormData) => str(form.get("website")) !== "";

async function run<T>(fn: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await fn() };
  } catch (e) {
    if (e instanceof AdminApiError) return { ok: false, error: e.message };
    console.error(e);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

// ------------------------------------------------------------------ Spin & Win codes

export type SpinCodeInput = {
  code: string;
  phone: string;
  planId?: number;
  items?: { productId: string; qty: number }[];
};
export type SpinCodeResult = { code: string; label: string; kind: "PERCENT" | "GIFT"; discount: number; amount: number };

/** What a Spin & Win code takes off a plan or the cart. The admin checks it belongs to this mobile number. */
export async function checkSpinCode(input: SpinCodeInput): Promise<ActionResult<SpinCodeResult>> {
  const code = str(input.code, 40);
  const phone = str(input.phone, 20).replace(/\D/g, "");
  if (!code) return { ok: false, error: "Enter your code." };
  if (!PHONE.test(phone)) return { ok: false, error: "First enter the mobile number you use in the app. The code is linked to it." };
  const items = input.items
    ?.map((i) => ({ productId: Number(i.productId), qty: Math.min(50, Math.max(1, Math.round(i.qty))) }))
    .filter((i) => Number.isInteger(i.productId));
  return run(() => adminPost<SpinCodeResult>("/spin-wins/check", { code, phone, planId: input.planId, items }));
}

// ------------------------------------------------------------------ Marketplace

export type CheckoutInput = {
  name: string;
  phone: string;
  address: string;
  items: { productId: string; qty: number }[];
  /** Spin & Win code, already shown as applied. */
  code?: string;
  website?: string;
};

export async function placeOrder(input: CheckoutInput): Promise<ActionResult<{ id: number; orderNo: string; total: number }>> {
  if (input.website) return { ok: true, data: { id: 0, orderNo: "", total: 0 } };
  const name = input.name.trim().slice(0, 100);
  const phone = input.phone.replace(/\D/g, "");
  const address = input.address.trim().slice(0, 500);
  if (!name) return { ok: false, error: "Enter your name." };
  if (!PHONE.test(phone)) return { ok: false, error: "Enter a 10-digit Indian mobile number." };
  if (address.length < 10) return { ok: false, error: "Enter your full delivery address with pincode." };
  const items = input.items
    .map((i) => ({ productId: Number(i.productId), qty: Math.min(50, Math.max(1, Math.round(i.qty))) }))
    .filter((i) => Number.isInteger(i.productId));
  if (!items.length) return { ok: false, error: "Your cart is empty." };
  // Prices are always recalculated by the admin from its database.
  return run(() =>
    adminPost<{ id: number; orderNo: string; total: number }>("/orders", { phone, name, address, items, source: "WEBSITE", code: str(input.code, 40) || undefined }),
  );
}

// ------------------------------------------------------------------ Consultation lead form

export type BookingResult = { slotAt?: string; slotTaken?: boolean };

export async function bookConsultation(form: FormData): Promise<ActionResult<BookingResult>> {
  if (isBot(form)) return { ok: true, data: {} };
  const phone = str(form.get("phone")).replace(/\D/g, "");
  const name = str(form.get("name"), 100);
  const email = str(form.get("email"), 191);
  if (!name || !PHONE.test(phone)) return { ok: false, error: "Check your name and mobile number." };
  if (email && !EMAIL.test(email)) return { ok: false, error: "Check your email address." };
  const details = [
    `City: ${str(form.get("city"), 100)}`,
    `Age: ${str(form.get("age"), 3)}`,
    `Gender: ${str(form.get("gender"), 20)}`,
    `Page: ${str(form.get("page"), 100)}`,
  ].join("\n");
  const slotId = Number(str(form.get("slotId"), 12)) || undefined;
  const age = Number(str(form.get("age"), 3)) || undefined;
  return run(async () => {
    const res = await adminPost<{ slot: { startsAt: string } | null; slotTaken?: boolean }>("/requests", {
      phone, name, email, type: "CONSULTATION", subject: "Free consultation (website)", details, source: "WEBSITE",
      city: str(form.get("city"), 100) || undefined, age, gender: str(form.get("gender"), 20) || undefined, slotId,
    });
    return { slotAt: res.slot?.startsAt, slotTaken: res.slotTaken };
  });
}

// ------------------------------------------------------------------ Newsletter

export async function subscribeNewsletter(form: FormData): Promise<ActionResult> {
  if (isBot(form)) return { ok: true };
  const email = str(form.get("email"), 191);
  if (!EMAIL.test(email)) return { ok: false, error: "Check your email address." };
  return run(async () => {
    await adminPost("/newsletter", { email, source: "WEBSITE" });
    return undefined;
  });
}

// ------------------------------------------------------------------ Blog comments

export async function postComment(form: FormData): Promise<ActionResult> {
  if (isBot(form)) return { ok: true };
  const postSlug = str(form.get("slug"), 191);
  const name = str(form.get("name"), 100);
  const email = str(form.get("email"), 191);
  const body = str(form.get("comment"), 3000);
  if (!name || !EMAIL.test(email) || body.length < 2) return { ok: false, error: "Fill in your name, email and comment." };
  return run(async () => {
    await adminPost("/comments", { postSlug, name, email, body });
    if (form.get("notify-posts")) await adminPost("/newsletter", { email, source: "WEBSITE" }).catch(() => undefined);
    return undefined;
  });
}

// ------------------------------------------------------------------ Contact page

export async function sendContactMessage(form: FormData): Promise<ActionResult> {
  if (isBot(form)) return { ok: true };
  const name = str(form.get("name"), 100);
  const phone = str(form.get("phone"), 20).replace(/\D/g, "");
  const email = str(form.get("email"), 191);
  const subject = str(form.get("subject"), 150);
  const message = str(form.get("message"), 3000);
  if (!name) return { ok: false, error: "Enter your name." };
  if (!phone && !email) return { ok: false, error: "Give a mobile number or an email address so we can reply." };
  if (phone && !PHONE.test(phone)) return { ok: false, error: "Enter a 10-digit Indian mobile number." };
  if (email && !EMAIL.test(email)) return { ok: false, error: "Check your email address." };
  if (message.length < 5) return { ok: false, error: "Write a short message." };
  return run(async () => {
    await adminPost("/contact", { name, phone, email, subject, message });
    return undefined;
  });
}

// ------------------------------------------------------------------ Join as a coach

export async function applyAsCoach(form: FormData): Promise<ActionResult> {
  if (isBot(form)) return { ok: true };
  const name = str(form.get("name"), 100);
  const phone = str(form.get("phone"), 20).replace(/\D/g, "");
  const email = str(form.get("email"), 191);
  const qualification = str(form.get("qualification"), 150);
  const experienceYears = Math.min(60, Math.max(0, Math.round(Number(str(form.get("experience"), 3)) || 0)));
  if (!name || !PHONE.test(phone)) return { ok: false, error: "Check your name and 10-digit mobile number." };
  if (email && !EMAIL.test(email)) return { ok: false, error: "Check your email address." };
  if (qualification.length < 2) return { ok: false, error: "Enter your highest qualification." };
  return run(async () => {
    await adminPost("/coach-applications", {
      name,
      phone,
      email,
      city: str(form.get("city"), 100),
      qualification,
      experienceYears,
      specialization: str(form.get("specialization"), 150),
      message: str(form.get("message"), 3000) || undefined,
    });
    return undefined;
  });
}

// ------------------------------------------------------------------ Online payments (Razorpay, via the admin)

type PublicPayment = { ref: string; status: string; payUrl: string | null; amount: number; description: string };

/** This site's own address, so Razorpay can send the customer back to /payment afterwards. */
async function returnUrl() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "";
  const proto = h.get("x-forwarded-proto")?.split(",")[0] ?? (host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https");
  return `${proto}://${host}/payment`;
}

/** Starts paying for a plan. Returns the Razorpay page to send the visitor to. */
export async function startPlanPayment(form: FormData): Promise<ActionResult<{ payUrl: string }>> {
  if (isBot(form)) return { ok: false, error: "Please try again." };
  const planId = Number(str(form.get("planId"), 10));
  const name = str(form.get("name"), 100);
  const phone = str(form.get("phone"), 20).replace(/\D/g, "");
  const email = str(form.get("email"), 191);
  if (!Number.isInteger(planId) || planId < 1) return { ok: false, error: "Choose a plan." };
  if (!name) return { ok: false, error: "Enter your name." };
  if (!PHONE.test(phone)) return { ok: false, error: "Enter your 10-digit mobile number." };
  if (email && !EMAIL.test(email)) return { ok: false, error: "Check your email address." };
  return run(async () => {
    const p = await adminPost<PublicPayment>("/payments", { phone, name, email, planId, source: "WEBSITE", code: str(form.get("code"), 40) || undefined, returnUrl: await returnUrl() });
    if (!p.payUrl) throw new AdminApiError("Online payment is not available right now. Please book a free consultation instead.", 503);
    return { payUrl: p.payUrl };
  });
}

/** Pays for a store order that was just placed. */
export async function payOrderOnline(input: { orderId: number; phone: string; name: string }): Promise<ActionResult<{ payUrl: string }>> {
  const phone = input.phone.replace(/\D/g, "");
  if (!PHONE.test(phone) || !Number.isInteger(input.orderId)) return { ok: false, error: "Something went wrong. Please try again." };
  return run(async () => {
    const p = await adminPost<PublicPayment>("/payments", { phone, name: input.name.slice(0, 100), orderId: input.orderId, source: "WEBSITE", returnUrl: await returnUrl() });
    if (!p.payUrl) throw new AdminApiError("Online payment is not available right now. We'll call you to confirm instead.", 503);
    return { payUrl: p.payUrl };
  });
}
