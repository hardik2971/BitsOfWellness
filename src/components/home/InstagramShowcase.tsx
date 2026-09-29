"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { InstagramFeed, InstagramItem, InstagramKind } from "@/lib/instagram";
import { buttonClass } from "@/components/ui/Button";
import {
  ChevronLeft,
  ChevronRight,
  Comment,
  Heart,
  Instagram,
  Pause,
  Play,
  Reel,
  Send,
  VolumeOff,
  VolumeOn,
} from "@/components/ui/Icons";

/** How long each post or reel stays on screen before the slider moves on. */
const SLIDE_MS = 4000;

const kindLabel: Record<InstagramKind, string> = {
  story: "Story",
  reel: "Reel",
  video: "Video",
  post: "Post",
  carousel: "Carousel",
};

/* prefers-reduced-motion as an external store (no setState in effects) */
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getMotionServer = () => false;

const compact = new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 });

function shortCaption(caption: string, max = 140) {
  const first = caption.split("\n").find((l) => l.trim()) ?? "";
  return first.length > max ? `${first.slice(0, max - 1).trimEnd()}…` : first;
}

/** Signed circular distance from the active slide (-2 … 2 are rendered). */
function offsetOf(i: number, active: number, n: number) {
  let d = (i - active + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

function cardStyle(d: number): CSSProperties {
  const abs = Math.abs(d);
  return {
    transform: `translateX(calc(-50% + ${d * 64}%)) scale(${1 - abs * 0.16})`,
    zIndex: 10 - abs,
    opacity: abs === 0 ? 1 : abs === 1 ? 0.55 : 0.2,
  };
}

function Avatar({ src, size = 40, ring = true }: { src: string; size?: number; ring?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full ${ring ? "p-[2px]" : ""}`}
      style={ring ? { background: "conic-gradient(from 210deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5, #feda75)" } : undefined}
    >
      <span className="block overflow-hidden rounded-full border-2 border-white bg-white">
        <Image src={src} alt="" width={size} height={size} className="block object-cover" style={{ width: size, height: size }} />
      </span>
    </span>
  );
}

type Props = { feed: InstagramFeed; profileUrl: string };

export function InstagramShowcase({ feed, profileUrl }: Props) {
  const { items, profile, highlights, live } = feed;
  const n = items.length;
  const [active, setActive] = useState(0);
  const [playState, setPlayState] = useState<"auto" | "paused" | "playing">("auto");
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const [muted, setMuted] = useState(true);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getMotion, getMotionServer);
  const rootRef = useRef<HTMLDivElement>(null);

  // Only rotate while the section is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = playState === "playing" || (playState === "auto" && !reducedMotion);
  const running = autoplay && !hovering && inView;
  const avatar = profile.picture ?? "/images/ig-avatar.png";

  const go = (i: number) => setActive(((i % n) + n) % n);
  const next = () => go(active + 1);
  const prev = () => go(active - 1);
  const current = items[active];

  return (
    <div ref={rootRef} className="container-x relative grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
      {/* ---------------- Left: profile + stories ---------------- */}
      <div className="min-w-0">
        <h2 id="ig-title" className="display-lg max-w-[13ch] text-white">
          Fresh from our kitchen on Instagram
        </h2>
        <p className="lead mt-5 max-w-md text-leaf-200">
          Stories, reels and recipes our coaches post every week. Tap a story to watch it here.
        </p>

        <div className="mt-9 flex items-center gap-4">
          <Avatar src={avatar} size={56} />
          <div>
            <p className="text-lg font-semibold text-white">{profile.username}</p>
            {live && (profile.followers !== undefined || profile.mediaCount !== undefined) ? (
              <p className="text-sm text-leaf-200">
                {profile.followers !== undefined ? <>{compact.format(profile.followers)} followers</> : null}
                {profile.followers !== undefined && profile.mediaCount !== undefined ? ", " : null}
                {profile.mediaCount !== undefined ? <>{compact.format(profile.mediaCount)} posts</> : null}
              </p>
            ) : (
              <p className="text-sm text-leaf-200">Recipes, plates and member wins</p>
            )}
          </div>
        </div>

        {highlights.length ? (
          <ul aria-label="Stories and highlights" className="scrollbar-none -mx-4 mt-8 flex gap-4 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0">
            {highlights.map((h) => {
              const isActive = h.index === active;
              return (
                <li key={`${h.label}-${h.index}`} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => go(h.index)}
                    aria-pressed={isActive}
                    aria-label={`Show ${h.label.toLowerCase()} ${h.isStory ? "story" : ""}`.trim()}
                    className="group flex w-[76px] flex-col items-center gap-2 rounded-2xl p-1"
                  >
                    <span
                      className={`rounded-full p-[3px] transition-transform group-hover:scale-105 ${isActive ? "scale-105" : ""}`}
                      style={{
                        background:
                          h.isStory || isActive
                            ? "conic-gradient(from 210deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5, #feda75)"
                            : "var(--color-leaf-600)",
                      }}
                    >
                      <span className="relative block size-[62px] overflow-hidden rounded-full border-[3px] border-ink">
                        <Image src={h.image} alt="" fill sizes="62px" quality={60} className="object-cover" />
                      </span>
                    </span>
                    <span className={`max-w-full truncate text-[13px] ${isActive ? "font-semibold text-white" : "text-leaf-200"}`}>{h.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("haldi", "md", "!shadow-none")}>
            <Instagram className="size-5" />
            Follow @{profile.username}
          </a>
          <a
            href={`${profileUrl.replace(/\/$/, "")}/reels/`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold text-white underline decoration-2 underline-offset-4 hover:text-brand-300"
          >
            <Reel className="size-5" />
            Watch all reels
          </a>
        </div>
      </div>

      {/* ---------------- Right: coverflow viewer ---------------- */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={`Instagram posts from @${profile.username}`}
        className="min-w-0"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovering(false);
        }}
      >
        {/* soft brand glow behind the phone */}
        <div className="relative -mx-4 overflow-hidden px-4 sm:mx-0 sm:px-0">
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/25 blur-3xl" />
          <div aria-live={running ? "off" : "polite"} className="relative mx-auto h-[462px] sm:h-[534px]">
            {items.map((item, i) => {
              const d = offsetOf(i, active, n);
              if (Math.abs(d) > 2) return null;
              const isActive = d === 0;
              return (
                <div
                  key={item.id}
                  className="absolute left-1/2 top-0 w-[260px] transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none sm:w-[300px]"
                  style={cardStyle(d)}
                  {...(isActive
                    ? { role: "group", "aria-roledescription": "slide", "aria-label": `${active + 1} of ${n}: ${kindLabel[item.kind]}` }
                    : { "aria-hidden": true })}
                >
                  {isActive ? (
                    <ActiveCard
                      item={item}
                      index={active}
                      total={n}
                      running={running}
                      autoplay={autoplay}
                      muted={muted}
                      onToggleMute={() => setMuted((m) => !m)}
                      onDone={next}
                      username={profile.username}
                      avatar={avatar}
                    />
                  ) : (
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => go(i)}
                      className="relative block aspect-[9/16] w-full overflow-hidden rounded-[28px] bg-leaf-900"
                    >
                      <Image src={item.image} alt="" fill quality={60} sizes="300px" className="object-cover" />
                      {item.video ? (
                        <span className="absolute right-3 top-3 text-white">
                          <Reel className="size-6" />
                        </span>
                      ) : null}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* controls */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous post"
            className="inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => setPlayState(autoplay ? "paused" : "playing")}
            aria-label={autoplay ? "Pause automatic slideshow" : "Play automatic slideshow"}
            className="inline-flex size-12 items-center justify-center rounded-full bg-white text-ink hover:bg-leaf-200"
          >
            {autoplay ? <Pause className="size-5" /> : <Play className="size-5" />}
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next post"
            className="inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronRight className="size-5" />
          </button>
          <p className="ml-2 min-w-14 text-sm tabular-nums text-leaf-200" aria-hidden="true">
            {active + 1} / {n}
          </p>
        </div>
        <p className="sr-only" aria-live="polite">
          {current ? `Showing ${kindLabel[current.kind].toLowerCase()} ${active + 1} of ${n}` : ""}
        </p>
      </div>
    </div>
  );
}

type ActiveCardProps = {
  item: InstagramItem;
  index: number;
  total: number;
  running: boolean;
  autoplay: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onDone: () => void;
  username: string;
  avatar: string;
};

function ActiveCard({ item, index, total, running, autoplay, muted, onToggleMute, onDone, username, avatar }: ActiveCardProps) {
  const caption = shortCaption(item.caption) || `A ${kindLabel[item.kind].toLowerCase()} from @${username}`;
  const segments = Math.min(total, 12);
  const seg = Math.min(index, segments - 1);

  return (
    <article className="relative aspect-[9/16] w-full overflow-hidden rounded-[28px] bg-leaf-900 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/10">
      <Image src={item.image} alt={caption} fill quality={70} sizes="300px" className="object-cover" />
      {item.video && autoplay ? (
        <video
          key={item.id}
          src={item.video}
          poster={item.image}
          autoPlay
          muted={muted}
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      {/* top: story-style progress bars + account */}
      <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/55 to-transparent px-3 pb-10 pt-3">
        <div className="flex gap-1" aria-hidden="true">
          {Array.from({ length: segments }, (_, s) => (
            <span key={s} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
              {s < seg ? <span className="block h-full w-full bg-white" /> : null}
              {s === seg ? (
                <span
                  key={`${item.id}-${index}`}
                  className="ig-progress block h-full w-full origin-left bg-white"
                  style={{
                    animation: `ig-progress ${SLIDE_MS}ms linear forwards`,
                    animationPlayState: running ? "running" : "paused",
                  }}
                  onAnimationEnd={onDone}
                />
              ) : null}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-white">
          <Avatar src={avatar} size={28} ring={false} />
          <span className="text-sm font-semibold">{username}</span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur">
            {item.kind === "reel" || item.video ? <Reel className="size-3.5" /> : null}
            {kindLabel[item.kind]}
          </span>
        </div>
      </div>

      {/* right: Instagram-style action rail (decorative) */}
      <div aria-hidden="true" className="absolute bottom-28 right-3 flex flex-col items-center gap-4 text-white drop-shadow">
        <Heart className="size-6" />
        <Comment className="size-6" />
        <Send className="size-6" />
      </div>

      {item.video && autoplay ? (
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          className="absolute right-3 top-[4.5rem] inline-flex size-11 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur hover:bg-black/60"
        >
          {muted ? <VolumeOff className="size-5" /> : <VolumeOn className="size-5" />}
        </button>
      ) : null}

      {/* bottom: caption + link */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-4 pb-4 pt-16 text-white">
        <p className="line-clamp-3 pr-8 text-[14px] leading-5">{caption}</p>
        <a
          href={item.permalink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink hover:bg-leaf-200"
        >
          <Instagram className="size-4" />
          {item.video ? "Watch on Instagram" : "Open on Instagram"}
        </a>
      </div>
    </article>
  );
}
