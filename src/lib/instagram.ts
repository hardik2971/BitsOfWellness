import "server-only";
import { site } from "./site";

/**
 * Instagram feed via the official "Instagram API with Instagram Login"
 * (Business or Creator account, permission `instagram_business_basic`).
 * Set INSTAGRAM_ACCESS_TOKEN to show your live stories, reels and posts.
 * Without it (or if the API fails) the section shows a curated fallback.
 *
 * Refresh long-lived tokens (60-day expiry) with:
 *   GET https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=TOKEN
 */

export type InstagramKind = "story" | "reel" | "video" | "post" | "carousel";

export type InstagramItem = {
  id: string;
  kind: InstagramKind;
  /** Still image (photo, or the video's cover frame). */
  image: string;
  /** MP4 for reels, videos and video stories. */
  video?: string;
  caption: string;
  permalink: string;
  timestamp?: string;
};

export type InstagramProfile = {
  username: string;
  picture?: string;
  followers?: number;
  mediaCount?: number;
};

export type InstagramHighlight = { label: string; index: number; image: string; isStory: boolean };

export type InstagramFeed = {
  live: boolean;
  profile: InstagramProfile;
  items: InstagramItem[];
  highlights: InstagramHighlight[];
};

type ApiMedia = {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_product_type?: "FEED" | "REELS" | "STORY" | "AD";
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
};

const GRAPH = "https://graph.instagram.com/v23.0";
const FIELDS = "id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp";
const handle = site.instagramHandle.replace(/^@/, "");

/* ------------------------------------------------------------------ */
/* Fallback shown until a token is configured                           */
/* ------------------------------------------------------------------ */

const fallbackItems: InstagramItem[] = [
  { id: "f1", kind: "post", image: "/images/hero-thali.webp", caption: "The plate we teach every new member: half sabzi, a quarter protein, a quarter roti or rice, and curd on the side.", permalink: site.social.instagram },
  { id: "f2", kind: "post", image: "/images/meal-breakfast.webp", caption: "Moong dal chilla with mint chutney: 18 g protein before 9 am, ready in 15 minutes.", permalink: site.social.instagram },
  { id: "f3", kind: "post", image: "/images/green-smoothie.webp", caption: "Spinach, cucumber, mint and amla. Our coaches' favourite 4 pm reset.", permalink: site.social.instagram },
  { id: "f4", kind: "post", image: "/images/meal-snack.webp", caption: "Roasted makhana and fruit chaat beats the biscuit tin every time.", permalink: site.social.instagram },
  { id: "f5", kind: "post", image: "/images/meal-dinner.webp", caption: "Paneer tikka night, no guilt. Dinner done in 20 minutes.", permalink: site.social.instagram },
  { id: "f6", kind: "post", image: "/images/nutrient-millets.webp", caption: "Ragi, jowar, bajra: why millets keep you full for longer than white rice.", permalink: site.social.instagram },
  { id: "f7", kind: "post", image: "/images/nutrient-protein.webp", caption: "Eight vegetarian protein sources already in your kitchen.", permalink: site.social.instagram },
  { id: "f8", kind: "post", image: "/images/blog-cucumber-salad.webp", caption: "Smashed cucumber salad: 80 calories, all crunch.", permalink: site.social.instagram },
];

const fallbackHighlights: InstagramHighlight[] = [
  { label: "Plates", index: 0, image: "/images/hero-thali.webp", isStory: false },
  { label: "Breakfast", index: 1, image: "/images/meal-breakfast.webp", isStory: false },
  { label: "Drinks", index: 2, image: "/images/green-smoothie.webp", isStory: false },
  { label: "Snacks", index: 3, image: "/images/meal-snack.webp", isStory: false },
  { label: "Dinner", index: 4, image: "/images/meal-dinner.webp", isStory: false },
];

function fallback(): InstagramFeed {
  return { live: false, profile: { username: handle }, items: fallbackItems, highlights: fallbackHighlights };
}

/* ------------------------------------------------------------------ */
/* Live API                                                             */
/* ------------------------------------------------------------------ */

async function graph<T>(path: string, token: string): Promise<T> {
  const sep = path.includes("?") ? "&" : "?";
  const res = await fetch(`${GRAPH}${path}${sep}access_token=${encodeURIComponent(token)}`, {
    next: { revalidate: 3600, tags: ["instagram"] },
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`Instagram API ${res.status} on ${path.split("?")[0]}`);
  return (await res.json()) as T;
}

function toItem(m: ApiMedia, forceStory = false): InstagramItem | null {
  const isVideo = m.media_type === "VIDEO";
  const image = isVideo ? m.thumbnail_url ?? m.media_url : m.media_url;
  if (!image) return null;
  const kind: InstagramKind = forceStory || m.media_product_type === "STORY"
    ? "story"
    : m.media_product_type === "REELS"
      ? "reel"
      : isVideo
        ? "video"
        : m.media_type === "CAROUSEL_ALBUM"
          ? "carousel"
          : "post";
  return {
    id: m.id,
    kind,
    image,
    video: isVideo ? m.media_url : undefined,
    caption: (m.caption ?? "").trim(),
    permalink: m.permalink ?? site.social.instagram,
    timestamp: m.timestamp,
  };
}

const kindLabel: Record<InstagramKind, string> = {
  story: "Story",
  reel: "Reels",
  video: "Videos",
  post: "Posts",
  carousel: "Posts",
};

export async function getInstagramFeed(limit = 10): Promise<InstagramFeed> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return fallback();

  try {
    const [profile, media, stories] = await Promise.all([
      graph<{ username?: string; profile_picture_url?: string; followers_count?: number; media_count?: number }>(
        "/me?fields=username,profile_picture_url,followers_count,media_count",
        token,
      ).catch(() => null),
      graph<{ data?: ApiMedia[] }>(`/me/media?fields=${FIELDS}&limit=${limit + 6}`, token),
      // Stories only exist for 24 hours and need a Business/Creator account; never fail the feed over them.
      graph<{ data?: ApiMedia[] }>(`/me/stories?fields=${FIELDS}`, token).catch(() => ({ data: [] as ApiMedia[] })),
    ]);

    const storyItems = (stories.data ?? []).map((m) => toItem(m, true)).filter((x): x is InstagramItem => x !== null);
    const mediaItems = (media.data ?? []).map((m) => toItem(m)).filter((x): x is InstagramItem => x !== null);
    const items = [...storyItems.slice(0, 4), ...mediaItems].slice(0, limit);
    if (!items.length) return fallback();

    // Story rings: live stories first, then the first reel and first post as "highlights".
    const highlights: InstagramHighlight[] = [];
    items.forEach((it, index) => {
      if (it.kind === "story" && highlights.length < 4) highlights.push({ label: "New", index, image: it.image, isStory: true });
    });
    for (const k of ["reel", "post", "carousel", "video"] as InstagramKind[]) {
      const index = items.findIndex((it) => it.kind === k);
      if (index >= 0 && !highlights.some((h) => h.label === kindLabel[k])) {
        highlights.push({ label: kindLabel[k], index, image: items[index].image, isStory: false });
      }
    }

    return {
      live: true,
      profile: {
        username: profile?.username ?? handle,
        picture: profile?.profile_picture_url,
        followers: profile?.followers_count,
        mediaCount: profile?.media_count,
      },
      items,
      highlights: highlights.slice(0, 6),
    };
  } catch (err) {
    console.warn("[instagram] falling back to local posts:", (err as Error).message);
    return fallback();
  }
}
