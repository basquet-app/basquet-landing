import { StockLogo } from "@/components/market/StockLogo";
import { UiCard } from "./UiCard";

const ROWS = [
  { ticker: "SPCX", weight: 40, bar: "w-2/5", amount: "$2.00" },
  { ticker: "TSLA", weight: 35, bar: "w-7/20", amount: "$1.75" },
  { ticker: "MSTR", weight: 25, bar: "w-1/4", amount: "$1.25" },
];

// The buy panel for Moonshots: the basket, how $5 splits across its stocks with a bar for each weight, and the button.
export function SplitVisual() {
  return (
    <UiCard>
      <div className="flex items-center justify-between">
        <span className="text-small font-semibold">Moonshots</span>
        <span className="text-small font-semibold tabular-nums">$5.00</span>
      </div>
      <ul className="mt-3 flex flex-col gap-2.5">
        {ROWS.map((r) => (
          <li key={r.ticker} className="flex items-center gap-2.5">
            <StockLogo ticker={r.ticker} className="size-6" />
            <span className="flex-1">
              <span className="flex justify-between text-caption">
                <span className="font-semibold">{r.ticker}</span>
                <span className="text-ink-2 tabular-nums">{r.amount}</span>
              </span>
              <span className="mt-1 block h-1 rounded-full bg-glass-3">
                <span className={`block h-full rounded-full bg-lime ${r.bar}`} />
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex justify-between border-t border-line pt-2.5 text-caption text-ink-2">
        <span>Network fee</span>
        <span className="text-ink">$0.00</span>
      </p>
      <div className="mt-3 flex h-9 items-center justify-center rounded-full bg-lime text-small font-semibold text-on-lime">Buy $5</div>
    </UiCard>
  );
}
