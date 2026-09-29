import Image from "next/image";

type Kind = "person" | "food" | "scene" | "fitness" | "doctor";
type Tone = "peach" | "mint" | "sand" | "dusk" | "rose";

const tones: Record<Tone, string> = {
  peach: "from-brand-200 via-brand-100 to-cream",
  mint: "from-leaf-300 via-leaf-200 to-leaf-100",
  sand: "from-[#e9d8c8] via-[#f2e6db] to-[#faf4ee]",
  dusk: "from-[#3a3a42] via-[#55525c] to-[#8b7d7a]",
  rose: "from-[#f6c9c0] via-[#fbe1d9] to-[#fdf1ec]",
};

type Props = {
  /** Put your real photo in /public/images and pass its path here. */
  src?: string;
  alt: string;
  kind?: Kind;
  tone?: Tone;
  className?: string;
  sizes?: string;
  priority?: boolean;
  rounded?: string;
};

/**
 * Image slot. Renders an optimised next/image when `src` is supplied, otherwise a
 * lightweight SVG illustration placeholder with the same footprint (zero network cost,
 * no layout shift). Swap in real photography by passing `src`.
 */
export function Photo({
  src,
  alt,
  kind = "person",
  tone = "peach",
  className = "",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
  rounded = "rounded-2xl",
}: Props) {
  if (src) {
    return (
      <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden ${rounded} ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={70} className="object-cover" />
      </div>
    );
  }
  const dark = tone === "dusk";
  const fg = dark ? "#f4e9e2" : "#1b1b1f";
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-gradient-to-br ${tones[tone]} ${rounded} ${className}`}
    >
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {kind === "food" ? (
          <g>
            <circle cx="100" cy="112" r="62" fill="#fff" opacity=".85" />
            <circle cx="100" cy="112" r="48" fill="#fb8c4a" opacity=".25" />
            <circle cx="84" cy="100" r="12" fill="#7fdcc0" />
            <circle cx="112" cy="96" r="10" fill="#f47a32" />
            <circle cx="108" cy="124" r="13" fill="#9fe7d2" />
            <circle cx="86" cy="128" r="8" fill="#dc5a0b" opacity=".7" />
            <path d="M126 116c6-6 12-4 14 0" stroke="#3a3a42" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        ) : kind === "scene" ? (
          <g>
            <circle cx="150" cy="50" r="22" fill="#fff" opacity=".6" />
            <path d="M0 170 60 110l40 36 30-26 70 60v20H0z" fill={fg} opacity=".12" />
            <path d="M0 185 50 150l50 30 40-22 60 42H0z" fill={fg} opacity=".18" />
          </g>
        ) : kind === "fitness" ? (
          <g fill={fg} opacity=".2">
            <circle cx="100" cy="58" r="22" />
            <path d="M58 200c0-44 18-74 42-74s42 30 42 74z" />
            <rect x="28" y="116" width="144" height="10" rx="5" />
            <rect x="20" y="104" width="14" height="34" rx="4" />
            <rect x="166" y="104" width="14" height="34" rx="4" />
          </g>
        ) : (
          <g fill={fg} opacity={dark ? 0.22 : 0.16}>
            <circle cx="100" cy="72" r="32" />
            <path d="M34 200c0-48 30-86 66-86s66 38 66 86z" />
            {kind === "doctor" ? (
              <path d="M78 122 100 160l22-38" stroke="#fff" strokeWidth="6" fill="none" opacity=".9" />
            ) : null}
          </g>
        )}
      </svg>
    </div>
  );
}

/** Initials avatar used in testimonials. */
export function Avatar({ name, className = "" }: { name: string; className?: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-700 ${className}`}
    >
      {initials}
    </span>
  );
}
