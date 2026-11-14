import { StockIcon } from "@/components/market/StockIcon";
import { STOCK_SVG_FILL } from "@/constants/stock-colors";
import { cn } from "@/lib/cn";
import { stockColor } from "@/lib/stock-color";
import type { Basket } from "@/types/basket";

// What's inside a basket and how much of each: one bar per stock, as wide as its weight.
export function WeightsCard({ basket, className }: { basket: Basket; className?: string }) {
  return (
    <section aria-label={`What's inside ${basket.name}`} className={cn("glass glass-rim flex flex-col gap-6 rounded-lg p-6 lg:p-8", className)}>
      <div className="flex flex-col gap-1.5">
        <span className="text-caption font-semibold tracking-label text-ink-3 uppercase">What’s inside</span>
        <h3 className="text-tile-sm">{basket.name}</h3>
        <p className="text-small text-ink-2">{basket.description}</p>
      </div>
      <ul className="flex flex-col gap-4">
        {basket.allocation.map((a) => (
          <li key={a.label} className="flex flex-col gap-2">
            <span className="flex items-center justify-between gap-3 text-control">
              <span className="flex items-center gap-2 font-semibold">
                <StockIcon ticker={a.label} color={a.color} size={24} />
                {a.label}
              </span>
              <span className="text-ink-2 tabular-nums">{a.weight}%</span>
            </span>
            {/* SVG, so the bar can be any width without inline styles. */}
            <svg viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden className="block h-1.5 w-full overflow-visible">
              <rect width={100} height={4} rx={2} className="fill-glass-2" />
              <rect width={a.weight} height={4} rx={2} className={STOCK_SVG_FILL[stockColor(a.label, a.color)]} />
            </svg>
          </li>
        ))}
      </ul>
      <p className="mt-auto text-caption text-ink-3">Weights are the basket’s targets. Rebalance puts it back to them in one tap.</p>
    </section>
  );
}
