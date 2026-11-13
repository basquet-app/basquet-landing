import Link from "next/link";
import { Sparkline } from "@/components/charts/Sparkline";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import { appUrl } from "@/lib/app-url";
import { cn } from "@/lib/cn";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";

// The basket doing best this week, big: its return, its line, and a way to open it in the app.
export function LeadBasketCard({ basket, className }: { basket: Basket; className?: string }) {
  return (
    <Link
      href={appUrl(`/baskets/${basket.id}`)}
      className={cn("haze grain group relative isolate flex flex-col gap-6 overflow-hidden rounded-lg p-6 shadow-hairline focus-ring lg:p-8", className)}
    >
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-3">
          <span className="text-caption font-semibold tracking-label text-ink-3 uppercase">Top basket this week</span>
          <span className="flex items-center gap-3">
            <Spheres items={basket.allocation.slice(0, 3)} size={32} />
            <span className="text-tile-sm lg:text-tile">{basket.name}</span>
          </span>
          <span className="text-small text-ink-2">
            {basket.curator.handle ? `by ${atHandle(basket.curator.handle)} · ` : ""}
            {basket.allocation.length} stocks
          </span>
        </div>
        <span className="grid size-10 flex-none place-items-center rounded-full bg-glass-2 shadow-hairline transition-transform duration-200 group-hover:translate-x-0.5">
          <Icon name="chevron-right" size={18} />
        </span>
      </div>
      <div className="relative z-10 flex flex-col gap-2">
        <Delta value={basket.returnPct} size="lg" className="text-display-xl lg:text-page-lg" />
        <span className="text-small text-ink-2">Past {basket.period === "ALL" ? "all time" : basket.period}</span>
      </div>
      <Sparkline values={basket.spark} tone={basket.returnPct < 0 ? "down" : "up"} className="relative z-10 h-28 lg:h-36" />
    </Link>
  );
}
