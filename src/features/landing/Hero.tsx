import { BrowserShot, PhoneShot } from "./Devices";
import { GetTheApps } from "./GetTheApps";
import { HeroScene } from "./HeroScene";

const LINES = [
  ["Baskets", "of", "stocks,"],
  ["from", "$5."],
];
// One delay per word, in reading order (Tailwind needs each class written out in full).
const WORD_DELAYS = [["[animation-delay:0ms]", "[animation-delay:70ms]", "[animation-delay:140ms]"], ["[animation-delay:240ms]", "[animation-delay:310ms]"]];

// The promise on the left and a basket filling up on the right; below them, the web app with the iPhone app in front of it.
export function Hero() {
  return (
    <section className="pt-12 pb-16 lg:pt-16 lg:pb-24">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col items-start text-left">
          <p className="flex items-center gap-2.5 text-small text-ink-2 motion-safe:animate-rise">
            <span aria-hidden className="relative flex size-2 flex-none">
              <span className="absolute inset-0 animate-ping rounded-full bg-lime opacity-60 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-lime" />
            </span>
            Live on Base, for everyone outside the US
          </p>
          <h1 className="mt-5 text-x-hero text-balance lg:text-headline">
            {LINES.map((line, l) => (
              <span key={line.join(" ")} className="block">
                {line.map((w, i) => (
                  <span key={w} className={`inline-block motion-safe:animate-rise ${WORD_DELAYS[l][i]}`}>
                    {w}
                    {i < line.length - 1 ? " " : null}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-md text-lead text-ink-2 motion-safe:animate-rise motion-safe:[animation-delay:380ms]">Pick an idea and buy every stock in it at once, in a single tap. On the web or your iPhone.</p>
          <GetTheApps where="hero" className="mt-8 motion-safe:animate-rise motion-safe:[animation-delay:480ms]" />
        </div>
        <div className="motion-safe:animate-rise motion-safe:[animation-delay:300ms]">
          <HeroScene />
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-4xl perspective-[1600px] lg:mt-28">
        <div className="tilt-in relative pr-6 pb-8 sm:pr-10 sm:pb-12">
          <BrowserShot />
          <PhoneShot className="absolute right-0 bottom-0 w-[24%] min-w-24 max-w-52" />
        </div>
      </div>
    </section>
  );
}
