import { APP_ENV, SENTRY_DSN } from "@/constants/env";

// Shared by browser, server and edge: off without a DSN, no personal data.
export const SENTRY_OPTIONS = {
  dsn: SENTRY_DSN || undefined,
  enabled: Boolean(SENTRY_DSN),
  environment: APP_ENV,
  sendDefaultPii: false,
  tracesSampleRate: 0.1,
};
