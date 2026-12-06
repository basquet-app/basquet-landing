import { BowlArt } from "@/components/illustrations/BowlArt";
import { GetTheApps } from "./GetTheApps";

// The last word: the hero's frame again, edge to edge, with the same two ways in.
export function ClosingFrame() {
  return (
    <section id="get-app" className="px-2 sm:px-3 lg:px-4">
      <div className="spotlight grain relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-xl px-6 py-16 text-center shadow-hairline lg:rounded-band lg:py-24">
        <BowlArt className="relative z-10 w-44 lg:w-60" />
        <h2 className="relative z-10 max-w-2xl text-band-sm text-balance lg:text-band">Buy your first basket</h2>
        <p className="relative z-10 max-w-lg text-lead text-ink-2 lg:text-intro">From $5, no network fees. Start on the web or get the iPhone app.</p>
        <GetTheApps where="band" className="relative z-10" />
      </div>
    </section>
  );
}
