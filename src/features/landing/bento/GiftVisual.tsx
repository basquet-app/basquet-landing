import { Icon } from "@/components/ui/Icon";

// A gift as the person receiving it sees it: who it's from, what it buys, one button to claim.
export function GiftVisual() {
  return (
    <div className="w-full max-w-60 -rotate-3 rounded-md bg-glass-2 p-5 shadow-hairline">
      <span className="grid size-9 place-items-center rounded-full bg-lime text-on-lime">
        <Icon name="gift" size={18} />
      </span>
      <p className="mt-4 text-small text-ink-2">A gift from a friend</p>
      <p className="mt-1 text-tile-sm">$25 of Moonshots</p>
      <div className="mt-4 flex h-9 items-center justify-center rounded-full bg-paper text-small font-semibold text-on-paper">Claim gift</div>
    </div>
  );
}
