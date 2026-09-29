# Bites Of Wellness — nutrition coaching website

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4.

```bash
npm install
cp .env.example .env.local     # then fill in the values
npm run dev                    # http://localhost:3000
npm run build && npm start     # production build (use this for Lighthouse)
npm run typecheck && npm run lint
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, plate method, nutrients, a day on the plan, programs, how coaching works, member voices, tools, Instagram feed, journal, FAQ |
| `/weight-loss` | Weight-loss program landing page |
| `/programs` | Weight management and disease management (PCOS, diabetes, thyroid) |
| `/personal-training` | 1:1 online personal training with lead form |
| `/pricing` | Plans, plan chooser, booking form, FAQ |
| `/experts` | Team, values, careers, founder |
| `/fat-to-fit` | 100-day challenge, macro calculator, free guides |
| `/bmi-calculator` | BMI calculator with Asian cut-offs |
| `/blog`, `/blog/[slug]` | Journal |
| `/success-stories`, `/success-stories/[slug]` | Member stories |

## Design system

"The family kitchen": colours from the logo (curry-leaf green `ink`, leaf greens, soft lime, haldi orange for the one primary action) on white, set in Bricolage Grotesque. Tokens and the type scale (`display-xl` … `display-sm`, `lead`) live in `src/app/globals.css`. Shared building blocks are in `src/components/sections` (`PageHero`, `ContactCta`, `PlanCards`, `FaqList`, cards) and the home sections in `src/components/home`.

## Instagram feed

The home page's Instagram section (`src/components/home/InstagramFeed.tsx`, data in `src/lib/instagram.ts`) reads your latest posts with the official **Instagram API with Instagram Login**. Posts are fetched on the server and refreshed at most once an hour, so visitors never hit Instagram's rate limits and no token reaches the browser.

1. Your Instagram account must be a **Business** or **Creator** account.
2. Go to [Meta for Developers](https://developers.facebook.com/apps) → create an app (type "Business") → add the **Instagram** product → **API setup with Instagram login**.
3. Add your Instagram account as a tester/owner, then **Generate token**. This gives a long-lived token (valid 60 days) with `instagram_business_basic` permission.
4. Set it in `.env.local` (and in your host's environment variables):
   ```
   NEXT_PUBLIC_INSTAGRAM_USERNAME=yourusername
   INSTAGRAM_ACCESS_TOKEN=IGAA...
   ```
5. Rebuild/redeploy. The section now shows your 6 latest posts; each tile opens the post on Instagram.

**Refresh the token before it expires** (any time after 24 hours, before 60 days):
```
curl "https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=YOUR_TOKEN"
```
Put the new token in your environment. A monthly cron job (for example a Vercel Cron or GitHub Action) that calls this URL and updates the variable keeps it alive. If the token is missing, expired or Instagram is down, the section automatically falls back to the on-brand grid in `src/lib/instagram.ts`, and the page never breaks.

## Customising

- **Brand name, phone, email, URLs:** `src/lib/site.ts`. The phone number and email there are placeholders. Replace them. Set `NEXT_PUBLIC_SITE_URL` in production.
- **Logo:** `public/main-logo.png` (size in `site.logoWidth`/`logoHeight`). Icons: `src/app/icon.png`, `src/app/apple-icon.png`. Share image: `public/og-image.png`.
- **Photos:** `public/images/` holds 30 AI-generated food, lifestyle and concept images (Higgsfield, GPT Image 2.5). Slots showing a specific person (before/after photos, member testimonials, named doctors, coaches and trainers) use the `<Photo>` placeholder on purpose. Use real, consented photos there by adding a file to `public/images/` and passing `src="/images/…"`.
- **Content:** stories, testimonials, articles, experts, plans, stats and FAQs in `src/lib/data.ts` are placeholder copy. Replace them with real, verified information before launch.
- **Forms** (newsletter, lead form, comments) only show a confirmation message. Connect them to your email tool or CRM.
