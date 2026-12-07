import { StockLogo } from "@/components/market/StockLogo";
import { Label } from "./Label";
import { UiCard } from "./tiles/UiCard";
import { Section } from "./Section";
import { Title } from "./Title";

const HOLDINGS = [
  { ticker: "NVDA", name: "NVIDIA" },
  { ticker: "TSLA", name: "Tesla" },
  { ticker: "ANT", name: "Anthropic" },
];

// Who holds the stocks: the label and title top left, a wallet in the middle, one line bottom right.
export function Wallet() {
  return (
    <Section>
      <div className="reveal grid gap-10 lg:grid-cols-[328px_1fr_328px] lg:gap-4">
        <div className="flex flex-col gap-8">
          <Label>Your wallet</Label>
          <Title title="In your wallet" fade="Held on Base, not by us" />
        </div>
        <div aria-hidden className="flex items-center justify-center rounded-lg bg-tile px-6 py-10 lg:py-14">
          <UiCard className="max-w-72">
            <div className="flex items-center justify-between text-small">
              <span className="text-ink-2">Your wallet</span>
              <span className="rounded-full bg-glass-2 px-2.5 py-0.5 text-caption font-medium">Base</span>
            </div>
            <p className="mt-1 text-tile-sm tabular-nums">0x1f4a…9c2e</p>
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {HOLDINGS.map((h) => (
                <li key={h.ticker} className="flex items-center gap-3 py-3">
                  <StockLogo ticker={h.ticker} className="size-7" />
                  <span className="flex-1 text-small font-medium">{h.name}</span>
                  <span className="text-small text-ink-2">{h.ticker}c</span>
                </li>
              ))}
            </ul>
          </UiCard>
        </div>
        <p className="self-end text-body text-ink-2">Every stock token sits in a wallet that’s yours, set up when you sign in. We only move them when you buy, sell, send a gift or withdraw.</p>
      </div>
    </Section>
  );
}
