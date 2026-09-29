import { site } from "@/lib/site";
import { getInstagramFeed } from "@/lib/instagram";
import { InstagramShowcase } from "./InstagramShowcase";

/** Server component: fetches stories, reels and posts (revalidated hourly) and hands them to the slider. */
export async function InstagramFeed() {
  const feed = await getInstagramFeed(10);

  return (
    <section aria-labelledby="ig-title" className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div aria-hidden="true" className="absolute -right-40 -top-40 size-[520px] rounded-full bg-leaf-700/40 blur-3xl" />
      <InstagramShowcase feed={feed} profileUrl={site.social.instagram} />
    </section>
  );
}
