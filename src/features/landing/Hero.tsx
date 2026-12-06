import { PROMISES } from "@/constants/landing";
import { GetTheApps } from "./GetTheApps";
import { ProductShots } from "./ProductShots";

// The promise, the two ways in, and both apps on screen underneath.
export function Hero() {
  return (
    <section className="px-2 pt-1 sm:px-3 lg:px-4">
      <div className="haze grain relative isolate overflow-hidden rounded-xl shadow-hairline lg:rounded-band">
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-16 pb-12 text-center lg:pt-24 lg:pb-16">
          <h1 className="text-hero-sm text-balance lg:text-hero">
            Baskets of stocks,
            <br />
            <span className="text-ink-2">from $5</span>
          </h1>
          <p className="mt-5 max-w-xl text-intro-sm text-ink-2 lg:mt-7 lg:text-intro">Buy a group of stocks around one idea in a single tap, on the web or on your iPhone.</p>
          <GetTheApps where="hero" className="mt-8 lg:mt-10" />
          <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-small text-ink-2">
            {PROMISES.map((p) => (
              <li key={p.title} className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-lime" />
                {p.title}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative z-10 px-4 sm:px-8 lg:px-12">
          <ProductShots />
        </div>
      </div>
    </section>
  );
}
