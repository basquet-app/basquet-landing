import { StockLogo } from "@/components/market/StockLogo";
import { BASKETS } from "@/constants/landing";
import { HoverCard } from "./HoverCard";
import { Label } from "./Label";
import { Numbers } from "./Numbers";
import { Section } from "./Section";
import { Title } from "./Title";

type BasketsProps = {
  stockCount?: number;
  basketCount?: number;
};

// Real baskets as tiles with the stocks inside each, the numbers, then the one price that matters.
export function Baskets({ stockCount = 0, basketCount = 0 }: BasketsProps) {
  return (
    <Section>
      <div className="reveal grid items-start gap-6 lg:grid-cols-2 lg:gap-4">
        <Label>Baskets</Label>
        <Title title="Ideas, not tickers" fade="Each basket is built around one" />
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-2 lg:mt-16 lg:grid-cols-4 lg:gap-4">
        {BASKETS.map((b) => (
          <li key={b.name} className="reveal">
            <HoverCard className="flex h-full flex-col gap-6 rounded-md bg-tile p-4 transition-colors duration-300 hover:bg-tile-2 lg:p-5">
              <span className="flex -space-x-2">
                {b.tickers.map((t) => (
                  <StockLogo key={t} ticker={t} className="size-7 ring-2 ring-tile" />
                ))}
              </span>
              <span>
                <span className="block text-body font-medium">{b.name}</span>
                <span className="block text-small text-ink-2">{b.count} stocks · from $5</span>
                <span className="mt-2 block text-small text-ink-3">
                  {b.tickers.join(" · ")}
                  {b.count > b.tickers.length ? ` +${b.count - b.tickers.length}` : null}
                </span>
              </span>
            </HoverCard>
          </li>
        ))}
      </ul>
      <Numbers stocks={stockCount} baskets={basketCount} />
      <div className="reveal mt-12 flex flex-col items-center gap-1 text-center lg:mt-16">
        <p className="text-x-hero">From $5 a basket</p>
        <p className="text-x-note text-ink-2">Your money is split across every stock inside. Prices move, and you can lose money.</p>
      </div>
    </Section>
  );
}
