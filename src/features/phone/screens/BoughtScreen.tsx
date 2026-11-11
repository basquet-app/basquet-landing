import { LogoMark } from "@/components/brand/LogoMark";
import { Icon } from "@/components/ui/Icon";
import type { Basket } from "@/types/basket";
import { PhoneButton } from "../PhoneButton";
import { PhoneFrame } from "../PhoneFrame";

// After a buy in the app: the confirmation and the lime share card, ready for X.
export function BoughtScreen({ basket }: { basket: Basket }) {
  const up = basket.returnPct >= 0;
  return (
    <PhoneFrame label={`You own ${basket.name} screen`} dock={<span className="flex w-full flex-col gap-2"><PhoneButton><Icon name="share" size={18} />Share to X</PhoneButton><span className="py-2 text-center text-body font-semibold">Done</span></span>}>
      <div className="flex flex-col items-center gap-3 px-5 pt-14 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-lime text-on-lime"><Icon name="check" size={24} strokeWidth={2.4} /></span>
        <span className="text-heading text-balance">You own {basket.name}</span>
        <span className="text-small text-ink-2">$25.00 bought across {basket.allocation.length} stocks. Your next $25 goes in next Monday.</span>
      </div>
      <div className="mx-4 mt-6 flex flex-col gap-3 rounded-lg bg-lime p-4.5 text-on-lime">
        <span className="flex items-center justify-between text-small font-semibold">
          {basket.name}
          <span className="flex items-center gap-1 font-bold"><LogoMark className="size-4" />basquet</span>
        </span>
        <span className="text-[36px] leading-10 font-semibold tracking-tight whitespace-nowrap tabular-nums">{up ? "↑" : "↓"} {Math.abs(basket.returnPct).toFixed(2)}%</span>
        <span className="flex items-center justify-between text-caption font-semibold">
          <span>@niabuilds · {basket.period} return</span>
          <span>basquet.app</span>
        </span>
      </div>
    </PhoneFrame>
  );
}
