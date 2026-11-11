import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { Basket } from "@/types/basket";
import { PhoneButton } from "../PhoneButton";
import { PhoneFrame } from "../PhoneFrame";

const QUICK = [5, 25, 100, 250];
const FREQUENCY = ["One time", "Weekly", "Monthly"];

// Buy in the app: the big amount, quick amounts, how often, and swipe to confirm.
export function BuyScreen({ basket }: { basket: Basket }) {
  return (
    <PhoneFrame label={`Buy ${basket.name} screen`} dock={<PhoneButton>Buy $25 every week</PhoneButton>}>
      <div className="flex items-center gap-3 px-4 py-2">
        <span className="glass grid size-9 place-items-center rounded-full text-ink-2"><Icon name="x" size={16} /></span>
        <span className="text-small font-semibold">Buy {basket.name}</span>
      </div>
      <div className="flex flex-col items-center gap-4 px-4 pt-8">
        <span className="text-small font-medium text-ink-2">Amount</span>
        <span className="text-amount tabular-nums"><span className="text-ink-2">$</span>25</span>
        <span className="flex gap-1.5">
          {QUICK.map((v) => (
            <span key={v} className={cn("flex h-8 items-center rounded-full px-3 text-small font-semibold tabular-nums", v === 25 ? "bg-lime text-on-lime" : "bg-glass-2 shadow-hairline")}>${v}</span>
          ))}
        </span>
        <span className="text-caption text-ink-3">Spread across {basket.allocation.length} stocks by weight. Gas-free.</span>
      </div>
      <div className="mx-4 mt-6 flex rounded-full bg-glass-2 p-1">
        {FREQUENCY.map((f) => (
          <span key={f} className={cn("flex-1 rounded-full py-1.5 text-center text-small font-semibold", f === "Weekly" ? "bg-lime text-on-lime" : "text-ink-2")}>{f}</span>
        ))}
      </div>
      <div className="mx-4 mt-3 flex items-center gap-3 rounded-md bg-glass-2 p-3">
        <span className="grid size-8 place-items-center rounded-full bg-glass-3"><Icon name="wallet" size={16} /></span>
        <span className="flex flex-1 flex-col"><span className="text-small font-semibold">Basquet balance</span><span className="text-caption text-ink-2">$1,240.50 available</span></span>
        <span className="grid size-5 place-items-center rounded-full bg-lime text-on-lime"><Icon name="check" size={12} strokeWidth={2.4} /></span>
      </div>
    </PhoneFrame>
  );
}
