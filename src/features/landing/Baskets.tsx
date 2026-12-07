import { StockLogo } from "@/components/market/StockLogo";
import { BASKETS } from "@/constants/landing";
import { Label } from "./Label";
import { Section } from "./Section";
import { Title } from "./Title";

// Real baskets as plain tiles, then the one number that matters.
export function Baskets() {
  return (
    <Section>
      <div className="reveal grid items-start gap-6 lg:grid-cols-2 lg:gap-4">
        <Label>Baskets</Label>
        <Title title="Ideas, not tickers" fade="Each basket is built around one" />
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-2 lg:mt-16 lg:grid-cols-4 lg:gap-4">
        {BASKETS.map((b) => (
          <li key={b.name} className="reveal flex flex-col gap-6 rounded-md bg-tile p-4 transition-colors duration-300 hover:bg-tile-2 lg:p-5">
            <span className="flex -space-x-2">
              {b.tickers.map((t) => (
                <StockLogo key={t} ticker={t} className="size-7 ring-2 ring-tile" />
              ))}
            </span>
            <span>
              <span className="block text-body font-medium">{b.name}</span>
              <span className="block text-small text-ink-2">{b.count} stocks · from $5</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="reveal mt-12 flex flex-col items-center gap-1 text-center lg:mt-16">
        <p className="text-x-hero">From $5 a basket</p>
        <p className="text-x-note text-ink-2">Your money is split across every stock inside. Prices move, and you can lose money.</p>
      </div>
    </Section>
  );
}
