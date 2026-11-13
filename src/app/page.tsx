import { BasketsSection } from "@/features/landing/BasketsSection";
import { ClosingFrame } from "@/features/landing/ClosingFrame";
import { FaqSection } from "@/features/landing/FaqSection";
import { FeaturePanels } from "@/features/landing/FeaturePanels";
import { Hero } from "@/features/landing/Hero";
import { InsideSection } from "@/features/landing/InsideSection";
import { SiteFooter } from "@/features/landing/SiteFooter";
import { SiteHeader } from "@/features/landing/SiteHeader";
import { DEMO_BASKET } from "@/constants/demo-basket";
import { bestOf, listBaskets, pickShowcase } from "@/services/baskets";

export default async function LandingPage() {
  const all = await listBaskets();
  const showcase = pickShowcase(all, 4);
  // Every section quotes a real basket; without the backend they use the demo one instead of leaving holes.
  const lead = showcase.length ? bestOf(showcase) : DEMO_BASKET;
  return (
    <div id="top" className="relative isolate">
      <SiteHeader />
      <main>
        <Hero lead={lead} baskets={all.length ? all : [DEMO_BASKET]} />
        <InsideSection lead={lead} />
        <FeaturePanels />
        <BasketsSection baskets={showcase} />
        <FaqSection />
        <ClosingFrame />
      </main>
      <SiteFooter />
    </div>
  );
}
