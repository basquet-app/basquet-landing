import posthog from "posthog-js";
import { POSTHOG_HOST, POSTHOG_KEY } from "@/constants/env";

// Where a visitor left the landing page for the web app, so the funnel shows which call to action works.
export type LandingEvent = "landing_cta_clicked";

let started = false;

// Browser only; without a key every call below is a no-op.
export function initAnalytics() {
  if (!POSTHOG_KEY || started || typeof window === "undefined") return;
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    ui_host: "https://us.posthog.com",
    capture_pageview: "history_change",
    person_profiles: "identified_only",
    disable_session_recording: true,
  });
  started = true;
}

export function track(event: LandingEvent, properties?: Record<string, string>) {
  if (started) posthog.capture(event, properties);
}
