// Public config, read once at build time.
const trim = (url: string) => url.replace(/\/$/, "");

export const SITE_URL = trim(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3200");
// The web app every call to action opens.
export const APP_URL = trim(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3100");

// Observability: each is off when its key is unset.
export const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN ?? "";
export const APP_ENV = process.env.NEXT_PUBLIC_APP_ENV || "development";
export const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "";
// Same-origin by default (the /ingest rewrite), so ad blockers don't drop events.
export const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "/ingest";
// Basquet's public API, for live prices and basket returns.
export const API_URL = trim(process.env.NEXT_PUBLIC_API_URL || "https://api.basquet.trade");
