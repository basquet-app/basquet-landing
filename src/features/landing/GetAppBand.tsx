import { appUrl } from "@/lib/app-url";
import { Container } from "./Container";
import { CtaLink } from "./CtaLink";
import { StoreBadge } from "./StoreBadge";

export function GetAppBand() {
  return (
    <Container id="get-app">
      <div className="flex flex-col gap-6 rounded-xl bg-lime px-6 py-8 text-on-lime lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:rounded-band lg:p-18">
        <div>
          <h2 className="text-band-sm lg:text-band">Buy your first basket.</h2>
          <p className="mt-3.5 max-w-lg text-lead text-on-lime-2 lg:text-intro">Pick a basket, buy it in one tap and share it with friends. Gas-free, on Base.</p>
        </div>
        <div className="flex flex-col gap-3 lg:items-end">
          <CtaLink cta="band_open_app" href={appUrl("/")} size="lg" variant="contrast">
            Open the web app
          </CtaLink>
          <div className="flex flex-col gap-3 sm:flex-row">
            <StoreBadge store="ios" />
            <StoreBadge store="android" />
          </div>
        </div>
      </div>
    </Container>
  );
}
