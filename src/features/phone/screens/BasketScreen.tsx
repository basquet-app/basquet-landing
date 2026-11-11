import { Sparkline } from "@/components/charts/Sparkline";
import { Spheres } from "@/components/market/Spheres";
import { StockIcon } from "@/components/market/StockIcon";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import type { Basket } from "@/types/basket";
import { PhoneButton } from "../PhoneButton";
import { PhoneFrame } from "../PhoneFrame";

// A basket's page in the app: what it is, how it has done, what's inside.
export function BasketScreen({ basket }: { basket: Basket }) {
  return (
    <PhoneFrame label={`${basket.name} basket screen`} dock={<span className="flex w-full gap-2"><PhoneButton tone="paper">Gift</PhoneButton><PhoneButton>Buy</PhoneButton></span>}>
      <div className="flex items-center justify-between px-4 py-2 text-ink-2">
        <span className="glass grid size-9 place-items-center rounded-full"><Icon name="x" size={16} /></span>
        <span className="glass grid size-9 place-items-center rounded-full"><Icon name="share" size={16} /></span>
      </div>
      <div className="flex flex-col gap-2 px-4 pt-1">
        <Spheres items={basket.allocation.slice(0, 5)} size={28} />
        <span className="text-heading">{basket.name}</span>
        <span className="line-clamp-2 text-small text-ink-2">{basket.description}</span>
        <Delta value={basket.returnPct} period={`Past ${basket.period}`} />
      </div>
      <Sparkline values={basket.spark} className="mt-3 h-24 px-1" />
      <div className="mt-4 flex flex-col px-4">
        <span className="mb-1 text-body font-semibold">What’s inside</span>
        {basket.allocation.slice(0, 3).map((a) => (
          <span key={a.label} className="flex items-center gap-2.5 py-1.5">
            <StockIcon ticker={a.label} color={a.color ?? 1} size={28} />
            <span className="flex-1 text-small font-semibold">{a.label}</span>
            <span className="rounded-full bg-glass-2 px-2 py-0.5 text-caption font-semibold tabular-nums">{a.weight}%</span>
          </span>
        ))}
      </div>
    </PhoneFrame>
  );
}
