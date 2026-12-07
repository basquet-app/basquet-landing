import { StockLogo } from "@/components/market/StockLogo";
import { UiCard } from "./UiCard";

const WEIGHTS = [
  { ticker: "NVDA", weight: 50, fill: "w-1/2", knob: "left-1/2" },
  { ticker: "AMD", weight: 30, fill: "w-3/10", knob: "left-3/10" },
  { ticker: "AVGO", weight: 20, fill: "w-1/5", knob: "left-1/5" },
];

// Building a basket: each stock with a slider for its weight, and the total that has to come to 100%.
export function WeightsVisual() {
  return (
    <UiCard>
      <p className="text-small font-semibold">New basket</p>
      <ul className="mt-3 flex flex-col gap-3.5">
        {WEIGHTS.map((w) => (
          <li key={w.ticker} className="flex items-center gap-2.5">
            <StockLogo ticker={w.ticker} className="size-6" />
            <span className="w-10 text-caption font-semibold">{w.ticker}</span>
            <span className="relative h-1 flex-1 rounded-full bg-glass-3">
              <span className={`block h-full rounded-full bg-lime ${w.fill}`} />
              <span className={`absolute top-1/2 size-3 -translate-1/2 rounded-full bg-paper shadow-float ${w.knob}`} />
            </span>
            <span className="w-8 text-right text-caption text-ink-2 tabular-nums">{w.weight}%</span>
          </li>
        ))}
      </ul>
      <p className="mt-3.5 flex justify-between border-t border-line pt-2.5 text-caption">
        <span className="text-ink-2">Total</span>
        <span className="font-semibold text-lime">100%</span>
      </p>
      <div className="mt-3 flex h-9 items-center justify-center rounded-full bg-paper text-small font-semibold text-on-paper">Create basket</div>
    </UiCard>
  );
}
