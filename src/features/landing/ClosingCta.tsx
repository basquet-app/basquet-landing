import { GetTheApps } from "./GetTheApps";
import { Section } from "./Section";

// The last ask before the footer: the price, one line, and the two ways in.
export function ClosingCta() {
  return (
    <Section className="reveal flex flex-col items-center gap-4 text-center">
      <h2 className="text-x-hero text-balance">Start with $5</h2>
      <p className="max-w-md text-lead text-ink-2">Pick a basket, tap Buy, and own every stock in it. On the web or your iPhone.</p>
      <GetTheApps where="closing" className="mt-4" />
    </Section>
  );
}
