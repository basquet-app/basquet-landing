import { GiftCard } from "@/components/wallet/GiftCard";
import type { Basket } from "@/types/basket";
import { Container } from "./Container";
import { LeadBasketCard } from "./LeadBasketCard";
import { SectionIntro } from "./SectionIntro";
import { WeightsCard } from "./WeightsCard";

const FACTS = [
  { value: "$5", label: "to buy a whole basket" },
  { value: "$0", label: "in network fees, ever" },
  { value: "1 tap", label: "to sell a basket or one stock" },
];

// What a basket is, shown rather than told: the one doing best this week, what's inside it, and a gift of it.
export function InsideSection({ lead }: { lead: Basket }) {
  return (
    <Container id="inside" className="py-18 lg:py-27">
      <SectionIntro kicker="Inside Basquet" title="One basket. The whole theme." />
      <div className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
        <LeadBasketCard basket={lead} className="lg:col-span-2" />
        <WeightsCard basket={lead} className="lg:row-span-2" />
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          <GiftCard from="basquet" amount={25} basketName={lead.name} items={lead.allocation.slice(0, 3)} message="Your first basket is on us." status="ready" />
          <ul className="glass glass-rim flex flex-col justify-between gap-5 rounded-lg p-6">
            {FACTS.map((f) => (
              <li key={f.value} className="flex items-baseline justify-between gap-4 not-first:border-t not-first:border-line not-first:pt-5">
                <span className="text-tile-sm lg:text-tile">{f.value}</span>
                <span className="text-right text-small text-ink-2">{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}
