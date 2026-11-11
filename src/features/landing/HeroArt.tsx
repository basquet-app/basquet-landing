import { BasketCard } from "@/components/market/BasketCard";
import { Avatar } from "@/components/ui/Avatar";
import { GiftCard } from "@/components/wallet/GiftCard";
import { appUrl } from "@/lib/app-url";
import type { Basket } from "@/types/basket";

// This week's featured basket (live), with a copy and a gift floating around it to show the social side.
export function HeroArt({ featured }: { featured?: Basket }) {
  const name = featured?.name ?? "Chip Kings";
  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col gap-4 lg:min-h-150 lg:max-w-none lg:block">
      {featured ? (
        <div className="lg:absolute lg:top-0 lg:left-0 lg:w-95">
          <BasketCard basket={featured} href={appUrl(`/baskets/${featured.id}`)} />
        </div>
      ) : null}
      <div className="glass glass-rim flex items-center gap-2.5 self-start rounded-full py-2.5 pr-4.5 pl-2.5 lg:absolute lg:top-90 lg:-right-2 lg:z-10">
        <Avatar name="Leo Park" size="md" />
        <span className="text-control font-semibold">@leowatches copied {name}</span>
      </div>
      <div className="w-full sm:w-80 sm:self-end lg:absolute lg:right-6 lg:bottom-0 lg:z-10 lg:w-75">
        <GiftCard from="niabuilds" amount={25} basketName={name} items={featured?.allocation.slice(0, 3)} status="ready" />
      </div>
    </div>
  );
}
