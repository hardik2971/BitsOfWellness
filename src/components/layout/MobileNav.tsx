"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { mainNav, site } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { Close, ExternalLink, Menu, Phone } from "@/components/ui/Icons";

/**
 * Full-screen mobile menu. Rendered in a portal on <body> because the sticky
 * header uses backdrop-filter, which would otherwise trap `position: fixed`.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const titleId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Keep Tab inside the open menu.
  const trapFocus = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const items = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex size-12 items-center justify-center rounded-full bg-leaf-100 text-ink hover:bg-leaf-200"
      >
        {open ? <Close className="size-6" /> : <Menu className="size-6" />}
      </button>

      {open
        ? createPortal(
            <div
              ref={panelRef}
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onKeyDown={trapFocus}
              className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-white lg:hidden"
            >
              <div className="container-x flex min-h-[72px] items-center justify-between border-b border-line">
                <p id={titleId} className="text-lg font-semibold text-ink">
                  Menu
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => close()}
                  aria-label="Close menu"
                  className="inline-flex size-12 items-center justify-center rounded-full bg-leaf-100 text-ink hover:bg-leaf-200"
                >
                  <Close className="size-6" />
                </button>
              </div>

              <nav
                aria-label="Mobile"
                className="container-x flex-1 pb-8 pt-2"
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) close(false);
                }}
              >
                <ul className="divide-y divide-line">
                  {mainNav.map((item) => (
                    <li key={item.label} className="py-3">
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="display-sm flex min-h-12 items-center gap-2 text-ink hover:text-leaf-700"
                        >
                          {item.label}
                          <ExternalLink className="size-5" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={item.href} className="display-sm flex min-h-12 items-center text-ink hover:text-leaf-700">
                          {item.label}
                        </Link>
                      )}
                      {item.children ? (
                        <ul className="mb-1 mt-1 grid gap-x-4 border-l-2 border-leaf-300 pl-4 min-[400px]:grid-cols-2">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="flex min-h-11 items-center text-[16px] text-ink-2 hover:text-ink hover:underline hover:underline-offset-4">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="sticky bottom-0 border-t border-line bg-white/95 py-4 backdrop-blur">
                <div className="container-x grid gap-2">
                  <LinkButton href="/pricing#book" variant="haldi" size="lg" className="w-full !shadow-none" onClick={() => close(false)}>
                    Book a free consultation
                  </LinkButton>
                  <a
                    href={site.phoneHref}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-[16px] font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-leaf-700"
                  >
                    <Phone className="size-5" />
                    Or call {site.phone}
                  </a>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
