import { StockIcon } from "@/components/market/StockIcon";
import type { Basket } from "@/types/basket";

const SHOWN = 8;

// The tokenized stocks inside the live baskets, along the floor of the hero, so the page says what you actually buy.
export function TickerStrip({ baskets }: { baskets: Basket[] }) {
  const seen = new Map<string, Basket["allocation"][number]>();
  for (const item of baskets.flatMap((b) => b.allocation)) if (!seen.has(item.label)) seen.set(item.label, item);
  const stocks = [...seen.values()].slice(0, SHOWN);
  if (!stocks.length) return null;
  return (
    <div className="relative z-10 border-t border-line px-5 py-5 lg:px-10 lg:py-6">
      <div className="mx-auto flex w-full max-w-landing flex-col items-center gap-4 lg:flex-row lg:justify-between lg:gap-8">
        <span className="text-caption font-semibold tracking-label text-ink-3 uppercase">Real tokenized stocks inside</span>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {stocks.map((s) => (
            <li key={s.label} className="flex items-center gap-2 text-control font-semibold text-ink-2">
              <StockIcon ticker={s.label} color={s.color} size={24} />
              {s.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
