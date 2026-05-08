# LaunchLift

Mobile-first MVP for helping app and website developers turn their product into organic short-form video experiments.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production services

1. Create a Supabase project and run `supabase/schema.sql`.
2. Add the environment variables from `.env.example` in Vercel.
3. Create a TikTok developer app with Login Kit and Display API.
4. Add `video.publish` only after the TikTok app is ready for review/audit, then set `TIKTOK_ENABLE_DIRECT_POST=true`.
5. Create a Stripe price and set `NEXT_PUBLIC_STRIPE_PRICE_ID`.

Without keys, the app runs in demo mode with local browser storage and generated strategy output.

## Built-in routes

- `/` mobile-first landing page.
- `/onboarding` product setup flow.
- `/dashboard` sprint dashboard with account setup, warm-up streaks, posting calendar, visual video recipes, ideas, paywall, and TikTok sync.
- `/pricing` three-tier paywall and Stripe Checkout entry.
- `/api/tiktok/oauth/start` and `/api/tiktok/oauth/callback` for TikTok Login Kit.
- `/api/tiktok/videos` for Display API video metadata.
- `/api/tiktok/publish` and `/api/tiktok/post-status` for approved Content Posting API flows.
- `/api/analyze` for strategy generation. It uses deterministic output unless `OPENAI_API_KEY` is set.
- `/api/discovery` for niche video inspiration cards. It uses deterministic output unless `OPENAI_API_KEY` is set.

## Safety notes

Do not commit real API keys. Put local secrets in `.env.local` and Vercel secrets in Project Settings.
If an API key has been pasted into chat or a public place, rotate it before using the project in production.

TikTok does not provide an unrestricted API for searching every niche's organic videos. The app currently uses safe benchmark-style inspiration cards and official authorized-account TikTok endpoints. Add any live third-party scraping source behind `/api/discovery` only if you are comfortable with its terms and reliability.

Research references used for the current product shape:

- TikTok Creative Center and Top Ads for high-performing format inspiration.
- TikTok Creator Search Insights for search-demand content ideas.
- TikTok Creative Codes for first-frame, native-feeling creative structure.
- TikTok Symphony Creative Studio and Symphony Avatars for AI UGC-style production workflows.
