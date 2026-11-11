import { withSentryConfig } from "@sentry/nextjs";
import type { NextConfig } from "next";
import { APP_URL } from "./src/constants/env";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "randomuser.me", pathname: "/api/portraits/**" },
      { protocol: "https", hostname: "api.coinbase.com", pathname: "/v1/tokenized-stocks/images/**" },
      { protocol: "https", hostname: "metadata.coinbase.com", pathname: "/equity_icons/**" },
    ],
  },
  // basquet.app links from before the web app moved to its own domain (shares, gifts, profiles) keep working.
  async redirects() {
    return ["/baskets", "/baskets/:path*", "/gift/:path*", "/people/:path*"].map((source) => ({ source, destination: `${APP_URL}${source}`, permanent: false }));
  },
  // PostHog goes through /ingest on this origin, so ad blockers don't drop events.
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
  skipTrailingSlashRedirect: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

// Errors reach Sentry through /monitoring on this origin; source maps upload only when SENTRY_AUTH_TOKEN is set.
export default withSentryConfig(nextConfig, {
  org: "basquet",
  project: "basquet-landing",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  tunnelRoute: "/monitoring",
  silent: !process.env.CI,
  sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
});
