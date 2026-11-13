import { PROMISES, TESTFLIGHT_URL } from "@/constants/landing";
import { appUrl } from "@/lib/app-url";
import type { Basket } from "@/types/basket";
import { CtaLink } from "./CtaLink";
import { HeroCallouts } from "./HeroCallouts";
import { TickerStrip } from "./TickerStrip";

type HeroProps = {
  /** The basket the callouts quote: the best performer this week. */
  lead: Basket;
  /** Every live basket, for the strip of stocks along the bottom. */
  baskets: Basket[];
};

// One big frosted frame, edge to edge outside the landing column: the promise in the middle, a few live numbers floating around it, and the stocks inside along the floor.
export function Hero({ lead, baskets }: HeroProps) {
  return (
    <section className="px-2 pt-1 sm:px-3 lg:px-4">
      <div className="haze grain relative isolate flex min-h-175 flex-col overflow-hidden rounded-xl shadow-hairline lg:min-h-200 lg:rounded-band">
        <HeroCallouts lead={lead} />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center px-5 pt-16 pb-10 text-center lg:pt-24">
          <span className="inline-flex h-8.5 items-center gap-2 rounded-full bg-glass-2 py-0 pr-3.5 pl-1.5 text-small font-semibold shadow-hairline backdrop-blur-md">
            <span className="inline-flex h-5.5 items-center rounded-full bg-lime px-2 text-caption font-bold text-on-lime">New</span>
            Built for Stocks Maxxing on Base
          </span>
          <h1 className="mt-6 text-hero-sm text-balance lg:mt-8 lg:text-hero">
            Baskets of stocks.
            <br />
            <span className="text-ink-2">From $5.</span>
          </h1>
          <p className="mt-5 max-w-xl text-intro-sm text-ink-2 lg:mt-7 lg:text-intro">
            Buy a whole theme in one tap: curated baskets of tokenized stocks, or one you build yourself. Share it, gift it, or copy what your friends own.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:mt-10">
            <CtaLink cta="hero_open_app" href={appUrl("/baskets")} variant="secondary" size="lg">
              Explore baskets
            </CtaLink>
            <CtaLink cta="hero_testflight" href={TESTFLIGHT_URL} target="_blank" rel="noreferrer" variant="tertiary" size="lg" className="backdrop-blur-md">
              Get the iPhone beta
            </CtaLink>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-small text-ink-2">
            {PROMISES.map((p) => (
              <li key={p.title} className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-lime" />
                {p.title}
              </li>
            ))}
          </ul>
        </div>
        <TickerStrip baskets={baskets} />
      </div>
    </section>
  );
}
