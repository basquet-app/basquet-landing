import { StockLogo } from "@/components/market/StockLogo";
import { Icon } from "@/components/ui/Icon";
import { UiCard } from "./UiCard";

// A gift as the person receiving it sees it: what it is, who it's from with a short note, and one button to claim it.
export function GiftVisual() {
  return (
    <UiCard>
      <div className="flex items-center justify-between">
        <span className="grid size-8 place-items-center rounded-full bg-lime text-on-lime">
          <Icon name="gift" size={16} />
        </span>
        <span className="flex -space-x-2">
          {["SPCX", "TSLA", "MSTR"].map((t) => (
            <StockLogo key={t} ticker={t} className="size-6 ring-2 ring-tile-2" />
          ))}
        </span>
      </div>
      <p className="mt-3 text-caption text-ink-2">From a friend · “Happy birthday!”</p>
      <p className="mt-0.5 text-section">$25 of Moonshots</p>
      <div className="mt-3 flex h-9 items-center justify-center rounded-full bg-paper text-small font-semibold text-on-paper">Claim gift</div>
    </UiCard>
  );
}
