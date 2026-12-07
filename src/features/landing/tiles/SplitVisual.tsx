import { buttonClasses } from "@/components/ui/button-styles";
import { BasketRow } from "../app/BasketRow";
import { Delta } from "../app/Delta";
import { DetailRows } from "../app/DetailRows";
import { OrderSplit } from "../app/OrderSplit";
import { Notice } from "./Notice";
import { UiCard } from "./UiCard";

const ROWS = [
  { ticker: "SPCX", weight: 40 },
  { ticker: "TSLA", weight: 35 },
  { ticker: "MSTR", weight: 25 },
];

// The basket page's buy panel for Moonshots, as in the app: how $5 splits across its stocks, then Buy. `full` adds the
// fee and total rows; `scene` adds the basket on top and the Bought notice that follows.
export function SplitVisual({ full, scene }: { full?: boolean; scene?: boolean }) {
  return (
    <div className="relative w-full max-w-80">
      <UiCard className="flex flex-col gap-3">
        {scene ? <BasketRow name="Moonshots" tickers={["SPCX", "TSLA", "MSTR"]} sub="3 stocks" end={<Delta value={4.24} period="1Y" />} className="pb-1" /> : null}
        <OrderSplit amount={5} rows={ROWS} />
        {full ? (
          <DetailRows
            rows={[
              { label: "Network fee", value: "$0.00 · paid by Basquet" },
              { label: "Total", value: "$5.00" },
            ]}
          />
        ) : null}
        <span className={buttonClasses({ size: full ? "lg" : "md", block: true })}>Buy for $5</span>
      </UiCard>
      {scene ? <Notice title="Bought Moonshots" text="3 stocks · $5.00" className="-top-9 -right-6 [--play-from:6%] [--play-to:20%]" /> : null}
    </div>
  );
}
