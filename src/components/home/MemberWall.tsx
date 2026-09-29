"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { Member } from "@/lib/data";
import { Pause, Play } from "@/components/ui/Icons";

/** How long each member's story stays up before the wall moves to the next face. */
const SLIDE_MS = 4000;

/* Tile colours cycle through the brand palette (all pairs pass AA for large text). */
const tones = [
  "bg-leaf-300 text-ink",
  "bg-brand-200 text-ink",
  "bg-ink text-leaf-200",
  "bg-leaf-700 text-white",
  "bg-white text-ink",
  "bg-brand-500 text-ink",
  "bg-leaf-100 text-leaf-700",
  "bg-brand-100 text-brand-800",
];

const programTone: Record<Member["program"], string> = {
  "Weight loss": "bg-leaf-300 text-ink",
  PCOS: "bg-brand-200 text-ink",
  Diabetes: "bg-leaf-100 text-leaf-700",
  Thyroid: "bg-brand-100 text-brand-800",
  "Personal training": "bg-ink text-white",
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** Mix of circles and rounded squares, like a photo wall. */
const shapeOf = (i: number) => ((i * 5) % 3 === 0 ? "rounded-[16%]" : "rounded-full");

/**
 * Desktop wall: 11 columns x 5 rows with deliberate gaps; the headline fills
 * columns 4–8 of rows 2–4. [column, row], 1-based, in reading order (37 slots).
 */
const slots: [number, number][] = [
  [1, 1], [2, 1], [3, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [11, 1],
  [1, 2], [2, 2], [3, 2], [9, 2], [10, 2], [11, 2],
  [1, 3], [2, 3], [3, 3], [9, 3], [10, 3], [11, 3],
  [1, 4], [2, 4], [3, 4], [9, 4], [10, 4], [11, 4],
  [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5],
];
/** On phones/tablets the faces flow 7 across; show whole rows only. */
const MOBILE_MAX = 35;

function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getMotionServer = () => false;

function Face({ member, index, className = "", sizes = "110px" }: { member: Member; index: number; className?: string; sizes?: string }) {
  if (member.photo) {
    return (
      <span className={`relative block overflow-hidden ${shapeOf(index)} ${className}`}>
        <Image src={member.photo} alt="" fill sizes={sizes} quality={70} className="object-cover" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`flex items-center justify-center font-bold tracking-tight ${shapeOf(index)} ${tones[index % tones.length]} ${className}`}
    >
      {initials(member.name)}
    </span>
  );
}

type Props = { members: Member[]; memberCount: string; illustrative?: boolean };

export function MemberWall({ members, memberCount, illustrative = false }: Props) {
  const n = members.length;
  const [active, setActive] = useState(0);
  const [playState, setPlayState] = useState<"auto" | "paused" | "playing">("auto");
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getMotion, getMotionServer);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = playState === "playing" || (playState === "auto" && !reducedMotion);
  const running = autoplay && !hovering && inView;
  const m = members[active];

  return (
    <div
      ref={rootRef}
      className="container-x"
      onMouseLeave={() => setHovering(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovering(false);
      }}
    >
      {/* ---------- Face wall with the headline in the middle ---------- */}
      <div className="mx-auto grid max-w-[560px] grid-cols-7 gap-2 sm:gap-3 lg:max-w-none lg:grid-cols-[repeat(11,minmax(0,90px))] lg:justify-center lg:gap-3 xl:gap-4">
        <div className="col-span-7 mb-8 text-center lg:mb-0 lg:flex lg:flex-col lg:items-center lg:justify-center lg:px-2 lg:[grid-column:4/9] lg:[grid-row:2/5]">
          <h2 id="voices-title" className="display-md text-ink">
            Join {memberCount} members eating well at home
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[16px] leading-7 text-ink-2">
            Real people, real kitchens, real weight lost with a Bites Of Wellness coach.
          </p>
        </div>

        {members.slice(0, slots.length).map((member, i) => {
          const isActive = i === active;
          const [col, row] = slots[i];
          return (
            <button
              key={member.name}
              type="button"
              style={{ "--c": col, "--r": row } as CSSProperties}
              onMouseEnter={() => {
                setHovering(true);
                setActive(i);
              }}
              onFocus={() => {
                setHovering(true);
                setActive(i);
              }}
              onClick={() => setActive(i)}
              aria-pressed={isActive}
              aria-label={`${member.name}, ${member.program}: read their story`}
              className={`group relative aspect-square w-full transition-transform duration-300 motion-reduce:transition-none lg:[grid-column:var(--c)] lg:[grid-row:var(--r)] ${
                i >= MOBILE_MAX ? "max-lg:hidden" : ""
              } ${isActive ? "z-10 scale-[1.06]" : "hover:scale-105"}`}
            >
              <Face
                member={member}
                index={i}
                sizes="(min-width: 1024px) 90px, 14vw"
                className={`size-full text-sm sm:text-xl ${isActive ? "ring-[3px] ring-ink ring-offset-[3px] ring-offset-leaf-200" : ""}`}
              />
            </button>
          );
        })}
      </div>

      {/* ---------- The active member's story ---------- */}
      <figure className="relative mx-auto mt-14 max-w-[1150px] overflow-hidden rounded-[2rem] bg-white/80 px-6 pb-20 pt-12 sm:px-12 lg:mt-16">
        <span aria-hidden="true" className="absolute left-6 top-2 font-serif text-[6rem] leading-none text-brand-500 sm:left-10">
          &ldquo;
        </span>
        <div aria-live={running ? "off" : "polite"} className="grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-12">
          <blockquote key={`q-${active}`} className="display-sm max-w-2xl text-ink motion-safe:animate-[fade-in_400ms_ease-out]">
            {m.quote}
          </blockquote>
          <figcaption key={`c-${active}`} className="flex items-center gap-4 md:flex-col md:text-center motion-safe:animate-[fade-in_400ms_ease-out]">
            <Face member={m} index={active} className="size-20 shrink-0 text-2xl shadow-card md:size-24 md:text-3xl" sizes="96px" />
            <div>
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${programTone[m.program]}`}>{m.program}</span>
              <span className="mt-2 block text-lg font-semibold text-ink">{m.name}</span>
              <span className="block text-sm text-muted">
                {m.result}, {m.city}
              </span>
            </div>
          </figcaption>
        </div>

        {/* 4-second progress + pause control */}
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-6 pb-4 sm:px-12">
          <span className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
            <span
              key={`p-${active}`}
              className="ig-progress block h-full w-full origin-left bg-leaf-600"
              style={{ animation: `ig-progress ${SLIDE_MS}ms linear forwards`, animationPlayState: running ? "running" : "paused" }}
              onAnimationEnd={() => setActive((a) => (a + 1) % n)}
            />
          </span>
          <span className="text-xs tabular-nums text-muted" aria-hidden="true">
            {active + 1} / {n}
          </span>
          <button
            type="button"
            onClick={() => setPlayState(autoplay ? "paused" : "playing")}
            aria-label={autoplay ? "Pause member stories" : "Play member stories"}
            className="inline-flex size-9 items-center justify-center rounded-full bg-ink text-white hover:bg-leaf-900"
          >
            {autoplay ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
        </div>
      </figure>
    </div>
  );
}
