"use client";

import { createContext, useContext, useEffect, useId, useMemo, useRef, useState, useTransition, type ReactNode } from "react";
import { payOrderOnline, placeOrder, type SpinCodeResult } from "@/app/actions";
import type { Product } from "@/lib/products";
import { errorClass, fieldClass, labelClass } from "@/components/tools/fields";
import { SpinCode } from "@/components/tools/SpinCode";
import { buttonClass } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";

const KEY = "bow-cart";
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type Lines = Record<string, number>;
type Ctx = { lines: Lines; add: (id: string) => void; set: (id: string, qty: number) => void; clear: () => void };

const CartContext = createContext<Ctx | null>(null);

function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("Cart components must be inside <CartProvider>");
  return c;
}

/** Holds the cart (kept in this browser only) and renders the sticky cart bar + checkout. */
export function CartProvider({
  products,
  freeDeliveryAbove,
  deliveryCharge,
  children,
}: {
  products: Product[];
  freeDeliveryAbove: number;
  deliveryCharge: number;
  children: ReactNode;
}) {
  const [lines, setLines] = useState<Lines>({});

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Lines;
      const known = new Set(products.map((p) => p.id));
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring browser-only state after hydration
      setLines(Object.fromEntries(Object.entries(saved).filter(([id, q]) => known.has(id) && q > 0)));
    } catch {
      /* storage unavailable: start empty */
    }
  }, [products]);

  const persist = (next: Lines) => {
    setLines(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const ctx: Ctx = {
    lines,
    add: (id) => persist({ ...lines, [id]: (lines[id] ?? 0) + 1 }),
    set: (id, qty) => {
      const next = { ...lines };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(50, qty);
      persist(next);
    },
    clear: () => persist({}),
  };

  return (
    <CartContext.Provider value={ctx}>
      {children}
      <CartBar products={products} freeDeliveryAbove={freeDeliveryAbove} deliveryCharge={deliveryCharge} />
    </CartContext.Provider>
  );
}

export function AddToCart({ product }: { product: Product }) {
  const { lines, add, set } = useCart();
  const qty = lines[product.id] ?? 0;
  if (!qty) {
    return (
      <button
        type="button"
        onClick={() => add(product.id)}
        className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-5 text-[15px] font-semibold text-white hover:bg-leaf-900"
      >
        Add to cart
      </button>
    );
  }
  return (
    <div className="mt-4 flex min-h-11 items-center justify-between rounded-full bg-leaf-100 px-2" aria-label={`${product.name} quantity`}>
      <button type="button" onClick={() => set(product.id, qty - 1)} className="size-10 rounded-full text-xl font-semibold text-ink hover:bg-white" aria-label="Remove one">
        −
      </button>
      <span className="font-semibold text-ink" aria-live="polite">
        {qty} in cart
      </span>
      <button type="button" onClick={() => add(product.id)} className="size-10 rounded-full text-xl font-semibold text-ink hover:bg-white" aria-label="Add one">
        +
      </button>
    </div>
  );
}

function CartBar({ products, freeDeliveryAbove, deliveryCharge }: { products: Product[]; freeDeliveryAbove: number; deliveryCharge: number }) {
  const { lines, set, clear } = useCart();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ orderNo: string; total: number; note?: string } | null>(null);
  const [payOnline, setPayOnline] = useState(true);
  const phone = useRef<HTMLInputElement>(null);
  // Remembers which cart the discount was worked out for: changing the cart means applying the code again.
  const [coupon, setCoupon] = useState<{ lines: Lines; result: SpinCodeResult } | null>(null);
  const applied = coupon && coupon.lines === lines ? coupon.result : null;

  const items = useMemo(
    () =>
      Object.entries(lines)
        .map(([pid, qty]) => ({ product: products.find((p) => p.id === pid), qty }))
        .filter((l): l is { product: Product; qty: number } => Boolean(l.product)),
    [lines, products],
  );
  const count = items.reduce((n, l) => n + l.qty, 0);
  const subtotal = items.reduce((n, l) => n + l.qty * l.product.price, 0);
  const delivery = subtotal >= freeDeliveryAbove ? 0 : deliveryCharge;
  const discount = applied?.discount ?? 0;
  const total = subtotal - discount + delivery;

  const open = () => {
    setError(null);
    setDone(null);
    dialog.current?.showModal();
  };

  const submit = (form: FormData) => {
    setError(null);
    start(async () => {
      const res = await placeOrder({
        name: String(form.get("name") ?? ""),
        phone: String(form.get("phone") ?? ""),
        address: String(form.get("address") ?? ""),
        website: String(form.get("website") ?? ""),
        items: items.map((l) => ({ productId: l.product.id, qty: l.qty })),
        code: applied?.code,
      });
      if (res.ok && res.data) {
        clear();
        if (payOnline && res.data.id) {
          const pay = await payOrderOnline({ orderId: res.data.id, phone: String(form.get("phone") ?? ""), name: String(form.get("name") ?? "") });
          if (pay.ok && pay.data) {
            window.location.href = pay.data.payUrl;
            return;
          }
          setDone({ ...res.data, note: pay.ok ? undefined : pay.error });
          return;
        }
        setDone(res.data);
      } else if (!res.ok) {
        setError(res.error);
      }
    });
  };

  return (
    <>
      {count > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 backdrop-blur">
          <div className="container-x flex items-center justify-between gap-4 py-3">
            <p className="text-[15px] text-ink">
              <strong>{count}</strong> {count === 1 ? "item" : "items"} · <strong>{inr(subtotal)}</strong>
            </p>
            <button type="button" onClick={open} className={buttonClass("haldi", "md", "!shadow-none")}>
              Checkout
            </button>
          </div>
        </div>
      ) : null}

      <dialog
        ref={dialog}
        aria-labelledby={`${id}-t`}
        className="m-auto w-[min(560px,calc(100vw-32px))] rounded-[var(--radius-photo)] bg-white p-0 text-ink backdrop:bg-ink/50"
      >
        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id={`${id}-t`} className="display-sm">
              {done ? "Order placed" : "Your order"}
            </h2>
            <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 px-2 text-sm font-semibold text-muted hover:text-ink">
              Close
            </button>
          </div>

          {done ? (
            <div className="mt-5">
              <span aria-hidden="true" className="inline-flex size-12 items-center justify-center rounded-full bg-leaf-600 text-white">
                <Check className="size-6" />
              </span>
              <p className="mt-4 text-[16px] leading-7">
                Order <strong>{done.orderNo}</strong> for <strong>{inr(done.total)}</strong> is placed. Our team will call you to
                confirm payment and delivery.
              </p>
              {done.note ? <p className="mt-2 text-sm text-muted">Online payment couldn&apos;t start: {done.note}</p> : null}
            </div>
          ) : (
            <>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {items.map(({ product: p, qty }) => (
                  <li key={p.id} className="flex items-center justify-between gap-3 py-3 text-[15px]">
                    <span className="min-w-0 flex-1">{p.name}</span>
                    <span className="flex items-center gap-1">
                      <button type="button" onClick={() => set(p.id, qty - 1)} className="size-9 rounded-full hover:bg-leaf-100" aria-label={`Remove one ${p.name}`}>
                        −
                      </button>
                      <span className="w-6 text-center">{qty}</span>
                      <button type="button" onClick={() => set(p.id, qty + 1)} className="size-9 rounded-full hover:bg-leaf-100" aria-label={`Add one ${p.name}`}>
                        +
                      </button>
                    </span>
                    <span className="w-20 text-right font-semibold">{inr(p.price * qty)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-1 text-[15px]">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd>{inr(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Delivery</dt>
                  <dd>{delivery ? inr(delivery) : "Free"}</dd>
                </div>
                {applied ? (
                  <div className="flex justify-between">
                    <dt className="text-muted">Spin &amp; Win: {applied.label}</dt>
                    <dd>{discount ? `− ${inr(discount)}` : "Gift added"}</dd>
                  </div>
                ) : null}
                <div className="flex justify-between text-lg font-bold">
                  <dt>Total</dt>
                  <dd>{inr(total)}</dd>
                </div>
              </dl>

              {items.length ? (
                <form action={submit} className="mt-6 grid gap-4">
                  <div>
                    <label htmlFor={`${id}-n`} className={labelClass}>Your name</label>
                    <input id={`${id}-n`} name="name" required autoComplete="name" className={`${fieldClass} mt-2`} />
                  </div>
                  <div>
                    <label htmlFor={`${id}-p`} className={labelClass}>Mobile number</label>
                    <input
                      ref={phone}
                      id={`${id}-p`}
                      name="phone"
                      onChange={() => setCoupon(null)} // the code belongs to one mobile number
                      type="tel"
                      inputMode="numeric"
                      required
                      pattern="[6-9][0-9]{9}"
                      maxLength={10}
                      autoComplete="tel-national"
                      placeholder="10-digit number"
                      className={`${fieldClass} mt-2`}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${id}-a`} className={labelClass}>Delivery address with pincode</label>
                    <textarea id={`${id}-a`} name="address" required minLength={10} rows={3} autoComplete="street-address" className={`${fieldClass} mt-2 resize-y py-3`} />
                  </div>
                  <SpinCode
                    applied={applied}
                    onChange={(result) => setCoupon(result && { lines, result })}
                    target={() => ({ phone: phone.current?.value ?? "", items: items.map((l) => ({ productId: l.product.id, qty: l.qty })) })}
                  />
                  <fieldset>
                    <legend className={labelClass}>How would you like to pay?</legend>
                    <div className="mt-2 grid gap-2">
                      {[
                        [true, "Pay online now", "UPI, cards, net banking or wallets via Razorpay"],
                        [false, "Pay on confirmation", "Our team calls you to confirm the order and payment"],
                      ].map(([value, title, sub]) => (
                        <label
                          key={String(value)}
                          className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3 has-[:checked]:border-ink has-[:checked]:bg-leaf-100"
                        >
                          <input type="radio" name="pay" checked={payOnline === value} onChange={() => setPayOnline(value as boolean)} className="mt-1 accent-[var(--color-ink,#1f2a1f)]" />
                          <span>
                            <span className="block text-[15px] font-semibold">{title as string}</span>
                            <span className="block text-sm text-muted">{sub as string}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  {error ? (
                    <p role="alert" className={errorClass}>
                      {error}
                    </p>
                  ) : null}
                  <button type="submit" disabled={pending} className={buttonClass("haldi", "lg", "!shadow-none disabled:opacity-60")}>
                    {pending ? (payOnline ? "Taking you to payment…" : "Placing order…") : `${payOnline ? "Pay" : "Place order"} · ${inr(total)}`}
                  </button>
                  <p className="text-center text-sm text-muted">
                    {payOnline ? "Secure payment by Razorpay. You'll come back here when it's done." : "No payment needed now. Final price is confirmed by our team."}
                  </p>
                </form>
              ) : (
                <p className="mt-6 text-muted">Your cart is empty.</p>
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
