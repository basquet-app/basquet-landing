import { StockLogo } from "@/components/market/StockLogo";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { Avatar } from "../app/Avatar";
import { Notice } from "./Notice";
import { STAGGER } from "./stagger";
import { UiCard } from "./UiCard";

const WEIGHTS = [
  { ticker: "NVDA", name: "NVIDIA", weight: 40 },
  { ticker: "AMD", name: "AMD", weight: 30 },
  { ticker: "AVGO", name: "Broadcom", weight: 30 },
];

// The basket builder, as in the app: your basket's name, each stock with its − % + pill, the 100% total, and a friend
// buying it once it's shared.
export function WeightsVisual() {
  return (
    <div className="relative w-full max-w-80">
      <UiCard className="flex flex-col gap-1">
        <div className="flex items-center justify-between pb-1">
          <span>
            <span className="block text-control font-semibold">AI Chips</span>
            <span className="block text-small text-ink-2">Your basket</span>
          </span>
          <span className="grid size-8 place-items-center rounded-full bg-glass-2 text-ink-2 shadow-hairline">
            <Icon name="pencil" size={14} />
          </span>
        </div>
        <ul>
          {WEIGHTS.map((w, i) => (
            <li key={w.ticker} className={cn("play flex items-center gap-3 py-2 [--play:slide]", STAGGER[i * 2])}>
              <StockLogo ticker={w.ticker} className="size-9" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-control font-semibold">{w.name}</span>
                <span className="block text-small font-semibold tracking-ticker text-ink-3">{w.ticker}</span>
              </span>
              <span className="inline-flex flex-none items-center rounded-full bg-glass-2 p-1 shadow-hairline">
                <span className="grid size-7 place-items-center rounded-full text-ink-2">
                  <Icon name="minus" size={14} strokeWidth={2} />
                </span>
                <span className="w-10 text-center text-control font-semibold tabular-nums">{w.weight}%</span>
                <span className="grid size-7 place-items-center rounded-full text-ink-2">
                  <Icon name="plus" size={14} strokeWidth={2} />
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className="flex items-center justify-between border-t border-line pt-3 text-control">
          <span className="text-ink-2">Total</span>
          <span className="flex items-center gap-1.5 font-semibold text-lime">
            <Icon name="check" size={14} strokeWidth={2.5} />
            100%
          </span>
        </p>
      </UiCard>
      <Notice title="Leo bought AI Chips" text="You earn a small fee" mark={<Avatar name="Leo" lime className="size-7 text-small" />} className="-top-9 right-6 [--play-from:6%] [--play-to:20%]" />
    </div>
  );
}
