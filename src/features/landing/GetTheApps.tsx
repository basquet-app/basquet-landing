import { TESTFLIGHT_URL } from "@/constants/landing";
import { appUrl } from "@/lib/app-url";
import { cn } from "@/lib/cn";
import { CtaLink } from "./CtaLink";

type GetTheAppsProps = { where: string; compact?: boolean; stacked?: boolean; className?: string };

// The two ways in: the web app, and the iPhone app (a public TestFlight beta until it's on the App Store).
// compact: small pills side by side; stacked: one above the other, full width.
export function GetTheApps({ where, compact, stacked, className }: GetTheAppsProps) {
  const size = compact ? "sm" : "md";
  return (
    <div className={cn("flex gap-2.5", stacked ? "w-full flex-col" : "flex-wrap", className)}>
      <CtaLink cta={`${where}_open_app`} href={appUrl("/baskets")} variant="secondary" size={size} block={stacked}>
        Open the web app
      </CtaLink>
      <CtaLink cta={`${where}_testflight`} href={TESTFLIGHT_URL} target="_blank" rel="noreferrer" variant="tertiary" size={size} block={stacked}>
        Get the iPhone app
      </CtaLink>
    </div>
  );
}
