import { TESTFLIGHT_URL } from "@/constants/landing";
import { appUrl } from "@/lib/app-url";
import { CtaLink } from "./CtaLink";

// The last word: the hero's frame again, edge to edge, with the two ways in.
export function ClosingFrame() {
  return (
    <section id="get-app" className="px-2 sm:px-3 lg:px-4">
      <div className="haze grain relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-xl px-6 py-16 text-center shadow-hairline lg:rounded-band lg:py-24">
        <h2 className="relative z-10 max-w-2xl text-band-sm text-balance lg:text-band">Buy your first basket</h2>
        <p className="relative z-10 max-w-lg text-lead text-ink-2 lg:text-intro">Pick an idea, buy it in one tap and share it with friends. No network fees, on Base.</p>
        <div className="relative z-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <CtaLink cta="band_open_app" href={appUrl("/")} variant="secondary" size="lg">
            Open the web app
          </CtaLink>
          <CtaLink cta="band_testflight" href={TESTFLIGHT_URL} target="_blank" rel="noreferrer" variant="tertiary" size="lg">
            Get the iPhone beta
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
