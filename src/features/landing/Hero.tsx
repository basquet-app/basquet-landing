import type { Basket } from "@/types/basket";
import { appUrl } from "@/lib/app-url";
import { Container } from "./Container";
import { CtaLink } from "./CtaLink";
import { HeroArt } from "./HeroArt";
import { TrustTicks } from "./TrustTicks";

export function Hero({ baskets }: { baskets: Basket[] }) {
  return (
    <Container className="grid items-center gap-12 pt-5 pb-0 lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-10 lg:pt-10 lg:pb-25">
      <div className="text-center lg:text-left">
        <span className="inline-flex h-8.5 items-center gap-2 rounded-full border border-glass-line bg-glass-2 py-0 pr-3.5 pl-1.5 text-small font-semibold">
          <span className="inline-flex h-5.5 items-center rounded-full bg-lime px-2 text-caption font-bold text-on-lime">New</span>
          Built for Stocks Maxxing on Base
        </span>
        <h1 className="mt-5.5 text-hero-sm lg:mt-7 lg:text-hero">
          Baskets of stocks.
          <br />
          <span className="text-ink-2">From $5.</span>
        </h1>
        <p className="mx-auto mt-4.5 max-w-xl text-intro-sm text-ink-2 lg:mt-7 lg:mx-0 lg:text-intro">
          Buy a whole theme in one tap: curated baskets of tokenized stocks, or one you build yourself. Share it, gift it, or copy what your friends own.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:mt-10 lg:justify-start">
          <CtaLink cta="hero_start" href={appUrl("/sign-in")} size="lg">
            Start with $5
          </CtaLink>
          <CtaLink cta="hero_explore" href={appUrl("/baskets")} size="lg" variant="secondary">
            Explore baskets
          </CtaLink>
        </div>
        <TrustTicks />
      </div>
      <HeroArt baskets={baskets} />
    </Container>
  );
}
