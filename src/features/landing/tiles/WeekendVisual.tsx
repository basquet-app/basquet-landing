import { cn } from "@/lib/cn";
import { Notice } from "./Notice";
import { STAGGER } from "./stagger";
import { UiCard } from "./UiCard";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const ROWS = [
  { name: "Nasdaq", open: [true, true, true, true, true, false, false] },
  { name: "Basquet", open: [true, true, true, true, true, true, true] },
];

// The week as a strip: Nasdaq shut on Saturday and Sunday, Basquet open all seven days, today (Saturday) marked, and a
// basket bought that Saturday.
export function WeekendVisual() {
  return (
    <div className="relative w-full max-w-80 pb-10">
    <UiCard>
      <div className="grid grid-cols-[4rem_repeat(7,1fr)] items-center gap-y-3 text-caption">
        <span />
        {DAYS.map((d, i) => (
          <span key={i} className={cn("text-center", i === 5 ? "font-semibold text-ink" : "text-ink-3")}>
            {d}
          </span>
        ))}
        {ROWS.map((r) => (
          <div key={r.name} className="contents">
            <span className={r.name === "Basquet" ? "font-semibold" : "text-ink-2"}>{r.name}</span>
            {r.open.map((open, i) => (
              <span key={i} className={cn("play mx-auto size-3 rounded-full [--play:pop]", STAGGER[i], open ? (r.name === "Basquet" ? "bg-lime" : "bg-ink-2") : "ring-1 ring-ink-3", i === 5 && "ring-2 ring-offset-2 ring-offset-tile-2", i === 5 && open && "ring-lime/40")} />
            ))}
          </div>
        ))}
      </div>
      <p className="mt-4 flex justify-between border-t border-line pt-2.5 text-caption">
        <span className="text-ink-2">Saturday, 11:20</span>
        <span className="flex items-center gap-1.5 font-semibold text-lime">
          <span className="size-1.5 rounded-full bg-lime" />
          Open
        </span>
      </p>
    </UiCard>
    <Notice title="Bought Moonshots" text="Saturday, 11:20 · $5.00" className="-bottom-1 left-8 [--play-from:6%] [--play-to:20%]" />
    </div>
  );
}
