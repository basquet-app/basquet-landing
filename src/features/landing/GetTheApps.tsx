import { TESTFLIGHT_URL } from "@/constants/landing";
import { appUrl } from "@/lib/app-url";
import { cn } from "@/lib/cn";
import { CtaLink } from "./CtaLink";

// The two ways in, side by side: the web app, and the iPhone app (a public TestFlight beta until it's on the App Store).
export function GetTheApps({ where, className }: { where: string; className?: string }) {
  return (
    <div className={cn("flex w-full flex-col gap-3 sm:w-auto sm:flex-row", className)}>
      <CtaLink cta={`${where}_open_app`} href={appUrl("/baskets")} variant="secondary" size="lg">
        Open the web app
      </CtaLink>
      <CtaLink cta={`${where}_testflight`} href={TESTFLIGHT_URL} target="_blank" rel="noreferrer" variant="tertiary" size="lg" className="backdrop-blur-md">
        Get the iPhone app
      </CtaLink>
    </div>
  );
}
