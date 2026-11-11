import { LogoMark } from "@/components/brand/LogoMark";
import { Sparkline } from "@/components/charts/Sparkline";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import { Money } from "@/components/ui/Money";
import type { IconName } from "@/constants/icons";
import type { Basket } from "@/types/basket";
import { PhoneFrame } from "../PhoneFrame";
import { PhoneTabBar } from "../PhoneTabBar";

const ACTIONS: [IconName, string][] = [["plus", "Buy"], ["arrow-down-left", "Deposit"], ["gift", "Gift"], ["swap", "Rebalance"]];

// The app's Home: balance with dimmed cents, round glass actions, your baskets, live trades.
export function HomeScreen({ baskets }: { baskets: Basket[] }) {
  return (
    <PhoneFrame label="Basquet Home screen" dock={<PhoneTabBar active={0} />}>
      <div className="flex items-center justify-between px-4 py-2">
        <LogoMark className="size-7" />
        <span className="flex items-center gap-2 text-ink-2">
          <Icon name="search" size={18} />
          <Avatar name="Nia Okafor" size="sm" />
        </span>
      </div>
      <div className="flex flex-col gap-1.5 px-4 pt-2">
        <span className="text-small font-medium text-ink-2">Total balance</span>
        <Money value={24087.83} className="text-[38px] leading-10 font-semibold tracking-tight" />
        <Delta value={18.73} period="This year" size="sm" />
      </div>
      <div className="mt-5 flex px-2">
        {ACTIONS.map(([icon, label]) => (
          <span key={label} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="glass glass-rim grid size-11 place-items-center rounded-full"><Icon name={icon} size={18} /></span>
            <span className="text-caption font-medium text-ink-2">{label}</span>
          </span>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between px-4">
        <span className="text-body font-semibold">Your baskets</span>
        <span className="text-small text-ink-2">See all</span>
      </div>
      <div className="mt-3 flex gap-3 overflow-hidden pl-4">
        {baskets.slice(0, 2).map((b, i) => (
          <div key={b.id} className="flex w-44 flex-none flex-col gap-3 rounded-lg border border-glass-line bg-glass p-3.5">
            <span className="flex items-center gap-2">
              <Spheres items={b.allocation.slice(0, 3)} size={22} />
              <span className="min-w-0 truncate text-small font-semibold">{b.name}</span>
            </span>
            <span className="flex flex-col">
              <Money value={i ? 4231.4 : 12480.2} className="text-title font-semibold" />
              <Delta value={b.returnPct} size="sm" period="all time" />
            </span>
            <Sparkline values={b.spark} className="h-8" />
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
