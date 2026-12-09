import Link from "next/link";
import { formatDate, type Expert, type Post, type Story } from "@/lib/data";
import { site } from "@/lib/site";
import { Photo, Avatar } from "@/components/ui/Photo";
import { ReadMore } from "./Common";

/** Article cover photo with its category. */
export function PostCover({
  post,
  className = "",
  sizes = "(min-width: 1024px) 400px, 92vw",
  priority,
}: {
  post: Post;
  className?: string;
  /** @deprecated kept for older call sites */
  ribbon?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Photo src={post.image} alt="" className="absolute inset-0" rounded="rounded-none" sizes={sizes} priority={priority} />
      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink">{post.category}</span>
    </div>
  );
}

export function BlogCard({ post, headingLevel = "h3", priority }: { post: Post; headingLevel?: "h2" | "h3"; priority?: boolean }) {
  const H = headingLevel;
  return (
    <article className="group flex h-full flex-col">
      <PostCover post={post} className="aspect-[4/3] rounded-[var(--radius-photo)]" priority={priority} />
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-sm text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readMins} min read
        </p>
        <H className="display-sm mt-2 text-ink">
          <Link href={`/blog/${post.slug}`} className="hover:text-brand-700">
            {post.title}
          </Link>
        </H>
        <p className="mt-3 line-clamp-2 text-[15px] leading-6 text-ink-2">{post.excerpt}</p>
        <div className="mt-auto pt-4">
          <ReadMore href={`/blog/${post.slug}`} label={post.title} text="Read the article" />
        </div>
      </div>
    </article>
  );
}

/** Compact article teaser — category, title, link. */
export function ArticleTeaser({ post }: { post: Post }) {
  return (
    <article className="flex h-full flex-col border-t-2 border-ink pt-5">
      <p className="text-sm font-semibold text-leaf-700">{post.category}</p>
      <h3 className="display-sm mt-2 text-ink">
        <Link href={`/blog/${post.slug}`} className="hover:text-brand-700">
          {post.title}
        </Link>
      </h3>
      <div className="mt-auto pt-4">
        <ReadMore href={`/blog/${post.slug}`} label={post.title} text="Read the article" />
      </div>
    </article>
  );
}

/**
 * Before/after slot. Uses placeholders on purpose: replace them with the member's
 * own consented photos (never stock or AI images) before publishing.
 */
export function StoryCover({ story, className = "" }: { story: Story; className?: string }) {
  // Until real, consented before/after photos exist, show the member's illustrative
  // food scene instead of a before/after layout (never fake a transformation).
  if (!(story.beforePhoto && story.afterPhoto) && story.scene) {
    return (
      <div className={`relative overflow-hidden bg-leaf-100 ${className}`}>
        <Photo
          src={story.scene}
          alt={`The kind of home meal ${story.name}'s plan was built around`}
          className="absolute inset-0"
          rounded="rounded-none"
          sizes="(min-width: 1024px) 400px, 92vw"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
        <p className="absolute right-3 top-3 rounded-full bg-ink px-3 py-1.5 text-sm font-semibold text-white">−{story.lost}</p>
        <p className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink">
          {story.days} days on the plan
        </p>
      </div>
    );
  }
  return (
    <div className={`relative grid grid-cols-2 gap-1 overflow-hidden bg-leaf-100 ${className}`}>
      <figure className="relative">
        <Photo
          src={story.beforePhoto}
          alt={`${story.name} at the start`}
          tone="sand"
          className="h-full w-full"
          rounded="rounded-none"
          sizes="(min-width: 1024px) 200px, 45vw"
        />
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">Day 0</figcaption>
      </figure>
      <figure className="relative">
        <Photo
          src={story.afterPhoto}
          alt={`${story.name} after ${story.days} days`}
          tone="mint"
          className="h-full w-full"
          rounded="rounded-none"
          sizes="(min-width: 1024px) 200px, 45vw"
        />
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">Day {story.days}</figcaption>
      </figure>
      <p className="absolute right-3 top-3 rounded-full bg-ink px-3 py-1.5 text-sm font-semibold text-white">−{story.lost}</p>
    </div>
  );
}

export function StoryCard({ story, headingLevel = "h3" }: { story: Story; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="flex h-full flex-col">
      <StoryCover story={story} className="aspect-[4/3] rounded-[var(--radius-photo)]" />
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-sm text-muted">
          {story.city}, {story.days} days
        </p>
        <H className="display-sm mt-2 text-ink">
          <Link href={`/success-stories/${story.slug}`} className="hover:text-brand-700">
            {story.title}
          </Link>
        </H>
        <p className="mt-3 line-clamp-2 text-[15px] leading-6 text-ink-2">{story.excerpt}</p>
        <div className="mt-auto pt-4">
          <ReadMore href={`/success-stories/${story.slug}`} label={story.title} />
        </div>
      </div>
    </article>
  );
}

/** Expert portrait. Placeholder until you add the expert's real photo. */
export function ExpertCard({ expert, variant = "light" }: { expert: Expert; variant?: "light" | "overlay" }) {
  if (variant === "overlay") {
    return (
      <figure className="relative overflow-hidden rounded-3xl">
        <Photo src={expert.image} alt={`Portrait of ${expert.name}`} tone={expert.tone} kind="person" className="aspect-[3/4] w-full" rounded="rounded-3xl" />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-12 text-white">
          <span className="block text-lg font-semibold">
            {expert.slug ? (
              <Link href={`/experts/${expert.slug}`} className="after:absolute after:inset-0 hover:underline">
                {expert.name}
              </Link>
            ) : (
              expert.name
            )}
          </span>
          <span className="block text-sm text-leaf-200">{expert.role}</span>
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className="relative">
      <Photo src={expert.image} alt={`Portrait of ${expert.name}`} tone={expert.tone} kind="doctor" className="aspect-[4/5] w-full" rounded="rounded-3xl" />
      <figcaption className="mt-4">
        <span className="display-sm block text-ink">
          {expert.slug ? (
            <Link href={`/experts/${expert.slug}`} className="after:absolute after:inset-0 hover:text-brand-700">
              {expert.name}
            </Link>
          ) : (
            expert.name
          )}
        </span>
        <span className="mt-1 block text-sm text-leaf-700">{expert.role}</span>
        {expert.creds ? <span className="mt-1 block text-sm text-muted">{expert.creds}</span> : null}
      </figcaption>
    </figure>
  );
}

export function TestimonialCard({ name, text }: { name: string; text: string }) {
  return (
    <figure className="flex w-72 shrink-0 flex-col gap-4 rounded-3xl bg-white p-6 sm:w-80">
      <blockquote className="text-[15px] leading-7 text-ink-2">&ldquo;{text}&rdquo;</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 text-[15px] font-semibold text-ink">
        <Avatar name={name} className="size-10 text-sm" />
        {name}
      </figcaption>
    </figure>
  );
}

/** Stylised phone mock-up of the app (pure HTML/CSS, no image weight). */
export function PhoneMock({ className = "", title = "Today's diet checklist" }: { className?: string; title?: string }) {
  return (
    <div
      role="img"
      aria-label={`${site.name} app screen showing ${title.toLowerCase()}`}
      className={`relative mx-auto aspect-[9/18] w-44 rounded-[2.2rem] border-[7px] border-ink bg-white p-2.5 shadow-card sm:w-52 ${className}`}
    >
      <div aria-hidden="true" className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-ink" />
      <div aria-hidden="true" className="space-y-2 text-[8px]">
        <div className="flex items-center gap-1.5">
          <span className="size-5 rounded-full bg-leaf-300" />
          <span className="h-2 w-16 rounded bg-ink/15" />
        </div>
        <div className="rounded-xl bg-ink p-2">
          <span className="block h-2 w-20 rounded bg-white/80" />
          <span className="mt-1 block h-2 w-12 rounded bg-brand-400" />
        </div>
        <div className="grid grid-cols-2 gap-1">
          <span className="aspect-[4/5] rounded-lg bg-leaf-200" />
          <span className="aspect-[4/5] rounded-lg bg-brand-100" />
        </div>
        <div className="space-y-1">
          {[80, 60, 90].map((w) => (
            <span key={w} className="flex items-center gap-1">
              <span className="size-2.5 rounded-full bg-leaf-600" />
              <span className="h-1.5 rounded bg-ink/15" style={{ width: `${w}%` }} />
            </span>
          ))}
        </div>
        <p className="pt-1 text-center font-semibold text-ink">{title}</p>
      </div>
    </div>
  );
}
