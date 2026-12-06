import { PROMISES } from "@/constants/landing";
import { FloatingOrbs } from "./FloatingOrbs";
import { GetTheApps } from "./GetTheApps";
import { Pill } from "./Pill";
import { ProductShots } from "./ProductShots";

// Three glass balls in the logo's sizes, biggest in lime, beside the short second line where they never cover the words.
const ORBS = [
  { tone: "lime" as const, className: "top-60 left-[8%] size-28" },
  { className: "top-64 right-[9%] size-20 [animation-delay:-3s]" },
  { className: "top-[27rem] left-[15%] size-12 [animation-delay:-5s]" },
];

// The promise under one soft spotlight, the two ways in, and both apps on screen underneath.
export function Hero() {
  return (
    <section className="px-2 pt-1 sm:px-3 lg:px-4">
      <div className="spotlight grain relative isolate overflow-hidden rounded-xl shadow-hairline lg:rounded-band">
        <FloatingOrbs orbs={ORBS} className="hidden lg:block" />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-14 pb-12 text-center lg:pt-22 lg:pb-16">
          <Pill>Live on Base</Pill>
          <h1 className="mt-6 text-hero-sm text-balance lg:mt-8 lg:text-hero">
            Baskets of stocks,
            <br />
            <span className="text-ink-3">from $5</span>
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
