import { BasketRow } from "../app/BasketRow";
import { Delta } from "../app/Delta";
import { Money } from "../app/Money";
import { Segmented } from "../app/Segmented";
import { UiCard } from "../tiles/UiCard";

// Home's Your baskets row for what you hold, as in the app, and the basket page's Buy / Sell switch on Sell.
export function HoldScreen() {
  return (
    <UiCard className="flex max-w-80 flex-col gap-3">
      <p className="text-section">Your baskets</p>
      <BasketRow
        name="Moonshots"
        tickers={["SPCX", "TSLA", "MSTR"]}
        sub="3 stocks"
        end={
          <span className="flex flex-col items-end">
            <span className="text-control font-semibold">
              <Money value={5.21} />
            </span>
            <Delta value={4.2} />
          </span>
        }
      />
      <Segmented options={["Buy", "Sell"]} picked="Sell" tone="down" />
    </UiCard>
  );
}
