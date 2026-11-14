# Basquet landing page

The marketing site for Basquet (basquet.trade): what it is, how it works, this week's live baskets, and buttons into the web app. Next.js 16 and Tailwind v4, with the web app's tokens and components (copied from `basquet-web/src`, so they look identical).

## Run it

```bash
cp .env.example .env.local
npm install
npm run dev        # http://localhost:3200
```

Live baskets come from the backend (`NEXT_PUBLIC_API_URL`, refreshed every 5 minutes). If the backend is down the page still renders and hides the baskets section.

| Variable | What it's for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | This site's URL (metadata and share links) |
| `NEXT_PUBLIC_APP_URL` | The web app every button opens |
| `NEXT_PUBLIC_API_URL` | The backend, for live baskets |
| `NEXT_PUBLIC_APP_ENV` | `development`, `preview` or `production` |
| `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN` | Errors (Sentry project `basquet-landing`); off when unset |
| `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST` | Pageviews and `landing_cta_clicked` (which button sent people to the app), through `/ingest`; off when unset |

## What's deliberately left out

- **Leaderboard:** it comes later, so it isn't in the nav, sections or footer.
- **Store badges:** they say "Soon" and don't link until the apps are in the stores.
- **Footer:** only links to pages that exist in the web app; Terms, Privacy, About and socials come once they exist.

## Deploy

Railway, as another service in the Basquet project: build `npm run build`, start `npm run start` (it reads Railway's `PORT`). Set the variables above, then add the domain `basquet.trade`; the web app moves to its own subdomain (for example `app.basquet.trade`), which goes in `NEXT_PUBLIC_APP_URL`.

## Commands

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```
