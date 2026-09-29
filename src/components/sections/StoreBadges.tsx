import { site } from "@/lib/site";
import { Apple, GooglePlay } from "@/components/ui/Icons";

export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a
        href={site.appStore}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center gap-2 rounded-lg bg-ink px-3 text-white hover:bg-ink-2"
      >
        <Apple className="size-5" />
        <span className="flex flex-col leading-none">
          <span className="text-[10px]">Download on the</span>
          <span className="text-sm font-semibold">App Store</span>
        </span>
      </a>
      <a
        href={site.playStore}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center gap-2 rounded-lg bg-ink px-3 text-white hover:bg-ink-2"
      >
        <GooglePlay className="size-5" />
        <span className="flex flex-col leading-none">
          <span className="text-[10px]">GET IT ON</span>
          <span className="text-sm font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
