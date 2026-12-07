import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { BasketRow } from "../app/BasketRow";
import { Segmented } from "../app/Segmented";
import { STAGGER } from "./stagger";
import { UiCard } from "./UiCard";

const RUNS = [
  { day: "Mon, Dec 7", state: "Bought", done: true },
  { day: "Mon, Dec 14", state: "Next" },
  { day: "Mon, Dec 21", state: "$25.00" },
];

// A weekly buy of Moonshots, as in the app: the basket and amount, How often on Weekly, and the buys it has done and will do.
export function RecurringVisual() {
  return (
    <UiCard className="flex flex-col gap-3">
      <BasketRow name="Moonshots" tickers={["SPCX", "TSLA", "MSTR"]} sub="Every Monday" end={<span className="text-display">$25</span>} />
      <Segmented options={["One time", "Weekly", "Monthly"]} picked="Weekly" />
      <ul className="flex flex-col rounded-md bg-glass-2 px-4 shadow-hairline">
        {RUNS.map((r, i) => (
          <li key={r.day} className={cn("play flex items-center gap-2.5 py-2.5 text-control [--play:slide] not-first:border-t not-first:border-line", STAGGER[i * 2])}>
            <span className={cn("grid size-6 place-items-center rounded-full", r.done ? "bg-lime text-on-lime" : "bg-glass-2 text-ink-2")}>
              <Icon name={r.done ? "check" : "repeat"} size={12} strokeWidth={2.5} />
            </span>
            <span className="flex-1">{r.day}</span>
            <span className={cn("tabular-nums", r.done ? "font-semibold text-lime" : "text-ink-2")}>{r.state}</span>
          </li>
        ))}
      </ul>
      <p className="text-center text-small text-ink-2">Pause or cancel any time.</p>
    </UiCard>
  );
}
