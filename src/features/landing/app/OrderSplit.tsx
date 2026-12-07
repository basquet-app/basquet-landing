import { StockLogo } from "@/components/market/StockLogo";
import { cn } from "@/lib/cn";
import { STAGGER } from "../tiles/stagger";

export type SplitRow = { ticker: string; weight: number };

// The app's "Your $5 buys": each stock's share of the amount, in an inset list. Rows slide in as it scrolls into view.
export function OrderSplit({ amount, rows }: { amount: number; rows: SplitRow[] }) {
  return (
    <div className="flex w-full flex-col gap-2 text-left">
      <p className="text-small font-medium text-ink-2">Your ${amount} buys</p>
      <ul className="flex flex-col rounded-md bg-glass-2 px-4 shadow-hairline">
        {rows.map((r, i) => (
          <li key={r.ticker} className={cn("play flex items-center gap-3 py-2.5 [--play:slide] not-first:border-t not-first:border-line", STAGGER[i * 2])}>
            <StockLogo ticker={r.ticker} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-control font-semibold tracking-ticker">{r.ticker}</span>
              <span className="block truncate text-small text-ink-3 tabular-nums">{r.weight}%</span>
            </span>
            <span className="text-control font-semibold tabular-nums">${((amount * r.weight) / 100).toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
