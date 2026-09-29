"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Expert } from "@/lib/data";
import { ChevronLeft, ChevronRight } from "@/components/ui/Icons";
import { ExpertCard } from "./Cards";

type Tab = { label: string; experts: Expert[] };

/**
 * Accessible tablist + horizontally scrolling expert row (CSS scroll-snap).
 * `pill` renders the rounded segmented control from the team page.
 */
export function ExpertsTabs({ tabs, variant = "overlay", pill = false }: { tabs: Tab[]; variant?: "overlay" | "light"; pill?: boolean }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const trackRef = useRef<HTMLUListElement>(null);

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Expert categories"
        onKeyDown={onKey}
        className={
          pill
            ? "scrollbar-none mx-auto flex max-w-3xl gap-1 overflow-x-auto rounded-full bg-brand-50 p-1"
            : "flex justify-center gap-6 border-b border-line"
        }
      >
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={`${base}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${base}-panel`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={
              pill
                ? `min-h-11 flex-1 whitespace-nowrap rounded-full px-5 text-sm transition ${
                    active === i ? "bg-brand-700 font-medium text-white" : "text-ink-2 hover:text-brand-700"
                  }`
                : `-mb-px min-h-11 border-b-2 px-1 text-sm transition ${
                    active === i ? "border-brand-600 font-medium text-ink" : "border-transparent text-muted hover:text-ink"
                  }`
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="relative mt-8">
        <ul ref={trackRef} className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2">
          {tabs[active].experts.map((e) => (
            <li key={e.name} className="w-[70%] shrink-0 snap-start sm:w-[45%] lg:w-[calc(25%-15px)]">
              <ExpertCard expert={e} variant={variant} />
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Previous experts"
          className="absolute -left-3 top-1/3 hidden size-10 items-center justify-center rounded-full bg-white shadow-card hover:bg-brand-50 md:inline-flex"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Next experts"
          className="absolute -right-3 top-1/3 hidden size-10 items-center justify-center rounded-full bg-white shadow-card hover:bg-brand-50 md:inline-flex"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
