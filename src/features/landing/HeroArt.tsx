import { Avatar } from "@/components/ui/Avatar";
import { GiftCard } from "@/components/wallet/GiftCard";
import { HomeScreen } from "@/features/phone/screens/HomeScreen";
import type { Basket } from "@/types/basket";

// The app's Home on a phone, with a copy and a gift floating beside it on wide screens.
export function HeroArt({ baskets }: { baskets: Basket[] }) {
  const name = baskets[0].name;
  return (
    <div className="relative mx-auto flex w-full max-w-130 justify-center">
      <HomeScreen baskets={baskets} />
      <div aria-hidden className="glass glass-rim absolute top-80 -left-2 hidden items-center gap-2.5 rounded-full py-2.5 pr-4.5 pl-2.5 sm:flex xl:-left-10">
        <Avatar name="Leo Park" size="md" />
        <span className="text-control font-semibold">@leowatches copied {name}</span>
      </div>
      <div aria-hidden className="absolute -right-2 bottom-4 hidden w-64 sm:block xl:-right-12">
        <GiftCard from="niabuilds" amount={25} basketName={name} items={baskets[0].allocation.slice(0, 3)} status="ready" />
      </div>
    </div>
  );
}
