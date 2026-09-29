import Link from "next/link";
import { site } from "@/lib/site";
import { WhatsApp } from "@/components/ui/Icons";

/** Fixed bottom call-to-action bar shown on every page in the design. */
export function StickyBar() {
  return (
    <aside
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur md:hidden"
    >
      <div className="container-x flex min-h-16 items-center justify-between gap-3 py-2">
        <p className="hidden text-sm font-medium text-ink md:block">{site.tagline}</p>
        <div className="flex w-full gap-2 md:w-auto">
          <Link
            href="/pricing"
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-leaf-300 px-6 text-sm font-medium text-ink hover:bg-leaf-400 md:flex-none md:px-10"
          >
            Talk To An Expert
          </Link>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border-2 border-leaf-400 bg-white px-6 text-sm font-medium text-ink hover:bg-leaf-100 md:flex-none md:px-8"
          >
            <WhatsApp className="size-5 text-[#128C3E]" />
            Whatsapp Us
          </a>
        </div>
      </div>
    </aside>
  );
}
