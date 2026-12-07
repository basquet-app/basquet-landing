import { StockLogo } from "@/components/market/StockLogo";
import { UiCard } from "./UiCard";

const NEXT = ["Mon 7 Dec", "Mon 14 Dec", "Mon 21 Dec"];

// A weekly buy as the app lists it: the basket and amount, when the next one runs, then the Mondays after it.
export function RecurringVisual() {
  return (
    <UiCard>
      <div className="flex items-center gap-2.5">
        <span className="flex -space-x-2">
          {["NVDA", "AVGO", "AMD"].map((t) => (
            <StockLogo key={t} ticker={t} className="size-6 ring-2 ring-tile-2" />
          ))}
        </span>
        <span className="flex-1 text-small font-semibold">AI Chips</span>
        <span className="text-small font-semibold tabular-nums">$25</span>
      </div>
      <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-lime/15 px-2.5 py-1 text-caption font-medium whitespace-nowrap text-lime">
        <span className="size-1.5 rounded-full bg-lime" />
        Weekly · next in 2 days
      </p>
      <ul className="mt-3 flex flex-col">
        {NEXT.map((d, i) => (
          <li key={d} className="flex items-center gap-3 py-1.5 text-caption">
            <span className={`size-2 rounded-full ring-2 ${i === 0 ? "bg-lime ring-lime/25" : "bg-glass-3 ring-transparent"}`} />
            <span className={`flex-1 ${i === 0 ? "text-ink" : "text-ink-2"}`}>{d}</span>
            <span className="text-ink-2 tabular-nums">$25</span>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex h-9 items-center justify-center rounded-full bg-glass-2 text-small font-semibold">Pause</div>
    </UiCard>
  );
}
