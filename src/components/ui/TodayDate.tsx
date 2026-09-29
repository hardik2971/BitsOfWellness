"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

function isoDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const format = (d: Date, timeZone?: string) =>
  d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone });

/**
 * Today's date in the visitor's own time zone. The server renders the India (IST)
 * date so the text is never empty; the browser swaps in the local date after hydration.
 * The page can stay statically cached — the date is always current.
 */
export function TodayDate({ className = "" }: { className?: string }) {
  const value = useSyncExternalStore(
    noop,
    () => {
      const now = new Date();
      return `${isoDate(now)}|${format(now)}`;
    },
    () => {
      const now = new Date();
      const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
      return `${isoDate(ist)}|${format(now, "Asia/Kolkata")}`;
    },
  );
  const [iso, label] = value.split("|");
  return (
    <time dateTime={iso} className={className}>
      {label}
    </time>
  );
}
