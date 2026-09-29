"use client";

import { useId, useState } from "react";
import { thaliItems } from "@/lib/thali";

/**
 * Pulsing hotspots over the hero thali. Hover, focus or tap a dot to see that
 * item's calories. Keyboard: Tab between dots, Escape closes.
 */
export function ThaliHotspots() {
  const [active, setActive] = useState<number | null>(null);
  const base = useId();

  return (
    <ul
      className="absolute inset-0"
      aria-label="Calories on this plate"
      onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
    >
      {thaliItems.map((item, i) => {
        const open = active === i;
        // Keep the card inside the plate: open below dots near the top, and
        // align to the dot's side near the left/right edges.
        const below = item.y < 30;
        const align = item.x < 32 ? "left-0" : item.x > 68 ? "right-0" : "left-1/2 -translate-x-1/2";
        const tipId = `${base}-tip-${i}`;
        return (
          <li
            key={item.name}
            className={`absolute -translate-x-1/2 -translate-y-1/2 ${open ? "z-20" : "z-10"}`}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            <button
              type="button"
              aria-label={`${item.name}: ${item.kcal} calories`}
              aria-expanded={open}
              aria-describedby={open ? tipId : undefined}
              // Mouse hover and keyboard focus open the card; taps are handled by onClick
              // (a tap also fires enter/focus, which would otherwise cancel the toggle).
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(i)}
              onBlur={() => setActive((a) => (a === i ? null : a))}
              onClick={() => setActive((a) => (a === i ? null : i))}
              onKeyDown={(e) => e.key === "Escape" && setActive(null)}
              className="relative flex size-11 items-center justify-center rounded-full"
            >
              {/* two soft rings, half a cycle apart, for a slow continuous ripple */}
              <span
                aria-hidden="true"
                className="hotspot-wave absolute inset-2 rounded-full border border-white/70 bg-white/20 motion-reduce:hidden"
              />
              <span
                aria-hidden="true"
                className="hotspot-wave absolute inset-2 rounded-full border border-white/70 bg-white/20 motion-reduce:hidden"
                style={{ animationDelay: "1.4s" }}
              />
              <span
                aria-hidden="true"
                className={`relative block size-4 rounded-full border-[3px] border-white shadow-[0_0_0_4px_rgb(255_255_255/0.25)] transition-colors ${
                  open ? "bg-brand-500" : "bg-brand-400"
                }`}
              />
            </button>

            <span
              id={tipId}
              role="tooltip"
              className={`pointer-events-none absolute w-48 rounded-2xl bg-white px-4 py-3 text-left text-ink shadow-card transition duration-200 motion-reduce:transition-none ${align} ${
                below ? "top-full mt-1" : "bottom-full mb-1"
              } ${open ? "visible translate-y-0 opacity-100" : "invisible opacity-0 " + (below ? "-translate-y-1" : "translate-y-1")}`}
            >
              <span className="block text-[15px] font-semibold leading-tight">{item.name}</span>
              <span className="mt-0.5 block text-xs text-muted">{item.portion}</span>
              <span className="mt-2 flex items-baseline gap-3">
                <span className="text-xl font-bold text-brand-700">
                  {item.kcal}
                  <span className="ml-0.5 text-xs font-semibold">kcal</span>
                </span>
                <span className="text-sm font-medium text-leaf-700">{item.protein} g protein</span>
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
