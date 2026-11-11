import { BasketCard } from "@/components/market/BasketCard";
import { appUrl } from "@/lib/app-url";
import type { Basket } from "@/types/basket";
import { Container } from "./Container";
import { CtaLink } from "./CtaLink";
import { SectionIntro } from "./SectionIntro";

// Live baskets from the backend; each opens its page in the web app.
export function BasketsSection({ baskets }: { baskets: Basket[] }) {
  if (!baskets.length) return null;
  return (
    <Container id="baskets" className="pb-18 lg:pb-27">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionIntro kicker="Baskets" title="What people are buying" />
        <CtaLink cta="baskets_see_all" href={appUrl("/baskets")} variant="tertiary" className="hidden lg:inline-flex">
          See all baskets
        </CtaLink>
      </div>
      {/* A sideways carousel on phones, like the app; a grid from tablets up. */}
      <div className="-mx-5 mt-8 flex scrollbar-none snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:mt-12 lg:grid-cols-4">
        {baskets.map((b) => (
          <BasketCard key={b.id} basket={b} href={appUrl(`/baskets/${b.id}`)} className="w-72 flex-none snap-start sm:w-full" />
        ))}
      </div>
      <CtaLink cta="baskets_see_all" href={appUrl("/baskets")} variant="tertiary" size="lg" block className="mt-4 lg:hidden">
        See all baskets
      </CtaLink>
    </Container>
  );
}
