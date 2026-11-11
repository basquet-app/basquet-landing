import { LogoMark } from "@/components/brand/LogoMark";
import { ListRow } from "@/components/data-display/ListRow";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { cn } from "@/lib/cn";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";

export function BasketListArt({ baskets }: { baskets: Basket[] }) {
  if (!baskets.length) return null;
  return (
    <div className="overflow-hidden rounded-md bg-glass-2">
      {baskets.map((b) => (
        <ListRow key={b.id} leading={<Spheres items={b.allocation.slice(0, 2)} size={26} />} title={b.name} subtitle={`${b.allocation.length} stocks`} end={<Delta value={b.returnPct} size="sm" period={b.period} />} />
      ))}
    </div>
  );
}

const QUICK = [5, 25, 100];

// A picture of the web app's amount picker, not a form: nothing here is pressable.
export function AmountArt() {
  return (
    <div aria-hidden className="flex flex-col items-center gap-4 rounded-md bg-glass-2 px-4 py-6">
      <span className="text-small font-medium text-ink-2">Amount</span>
      <span className="text-amount tabular-nums"><span className="text-ink-2">$</span>25</span>
      <span className="flex gap-2">
        {QUICK.map((v) => (
          <span key={v} className={cn("flex h-9 items-center rounded-full px-4 text-control font-semibold tabular-nums", v === 25 ? "bg-lime text-on-lime" : "bg-glass-2 shadow-hairline")}>
            ${v}
          </span>
        ))}
      </span>
    </div>
  );
}

// A small copy of the web app's basket share image (the card a basket link unfurls as).
export function ShareArt({ basket }: { basket?: Basket }) {
  if (!basket) return null;
  const up = basket.returnPct >= 0;
  return (
    <div aria-hidden className="flex flex-col gap-5 rounded-lg bg-canvas bg-[radial-gradient(circle_at_85%_10%,var(--glow),transparent_60%)] p-5 shadow-hairline">
      <div className="flex items-center justify-between text-small">
        <span className="flex items-center gap-1.5 font-bold"><LogoMark className="size-4" />basquet</span>
        <span className="text-ink-2">Made by {atHandle(basket.curator.handle) || basket.curator.name}</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-heading">{basket.name}</span>
        <span className={up ? "text-display text-lime" : "text-display text-down"}>
          {up ? "+" : "−"}{Math.abs(basket.returnPct).toFixed(1)}% <span className="text-lead font-normal text-ink-2">{basket.period}</span>
        </span>
      </div>
      <div className="flex items-center justify-between gap-3">
        <Spheres items={basket.allocation.slice(0, 4)} size={28} />
        <span className="text-caption text-ink-2">{basket.allocation.length} stocks · on Base</span>
      </div>
    </div>
  );
}
