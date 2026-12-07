import { buttonClasses } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/Icon";
import { BasketRow } from "../app/BasketRow";
import { Delta } from "../app/Delta";
import { STAGGER } from "./stagger";
import { UiCard } from "./UiCard";

// A short chat in Ask, as in the app: your question, the answer with the basket it's about, then the composer.
export function AskVisual() {
  return (
    <UiCard className="flex flex-col gap-3.5">
      <p className={`play self-end rounded-md rounded-br-lg bg-glass-2 px-3.5 py-2.5 text-small shadow-hairline ${STAGGER[0]}`}>What’s inside Moonshots?</p>
      <div className={`play flex items-start gap-2.5 ${STAGGER[2]}`}>
        <span className="grid size-7 flex-none place-items-center rounded-full bg-lime text-on-lime">
          <Icon name="sparkle" size={14} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-2.5 pt-1">
          <p className="text-small">Three stocks: SpaceX at 40%, Tesla at 35% and Strategy at 25%.</p>
          <BasketRow
            name="Moonshots"
            tickers={["SPCX", "TSLA", "MSTR"]}
            sub={<Delta value={4.24} period="1Y" />}
            end={<span className={buttonClasses({ size: "sm" })}>Buy</span>}
            className="rounded-md bg-glass-2 p-2.5 shadow-hairline"
          />
        </div>
      </div>
      <div className={`play flex items-center gap-2 rounded-full bg-glass-2 py-1.5 pr-1.5 pl-4 shadow-hairline ${STAGGER[5]}`}>
        <span className="flex-1 truncate text-small text-ink-3">Ask about any basket or stock</span>
        <span className="grid size-8 flex-none place-items-center rounded-full bg-lime/50 text-on-lime">
          <Icon name="arrow-up" size={14} />
        </span>
      </div>
    </UiCard>
  );
}
