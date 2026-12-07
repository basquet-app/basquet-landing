import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { Delta } from "../app/Delta";
import { Spheres } from "../app/Spheres";
import { UiCard } from "../tiles/UiCard";

// Real baskets and their 1-year returns from the app (Dec 7, 2026), in its basket-list rows; the middle one is picked.
const CHOICES = [
  { name: "AI Software", tickers: ["ANT", "PLTR", "MSFT"], holders: 1, ret: 12.83 },
  { name: "Play & Stream", tickers: ["NFLX", "TTWO", "SPCX"], holders: 0, ret: 6.92, picked: true },
  { name: "Moonshots", tickers: ["SPCX", "TSLA", "MSTR"], holders: 1, ret: 4.24 },
];

// The app's Baskets list: logos, name, holders and return. The picked basket is highlighted the way the app shows hover.
export function PickScreen() {
  return (
    <UiCard className="flex max-w-80 flex-col gap-2">
      <p className="text-section">Baskets</p>
      <div className="-mx-2 flex flex-col">
        {CHOICES.map((c) => (
          <div key={c.name} className={cn("flex items-center gap-3 rounded-md px-2 py-2", c.picked && "bg-glass-2")}>
            <Spheres tickers={c.tickers} className="size-6" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-control font-semibold">{c.name}</span>
              <span className="inline-flex items-center gap-1.5 text-small text-ink-2 tabular-nums">
                <Icon name="users" size={14} />
                {c.holders}
              </span>
            </span>
            <Delta value={c.ret} />
          </div>
        ))}
      </div>
    </UiCard>
  );
}
