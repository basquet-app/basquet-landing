import { Baskets } from "@/features/landing/Baskets";
import { BuiltFor } from "@/features/landing/BuiltFor";
import { FaqSection } from "@/features/landing/FaqSection";
import { FeatureTiles } from "@/features/landing/FeatureTiles";
import { ClosingCta } from "@/features/landing/ClosingCta";
import { Details } from "@/features/landing/Details";
import { Hero } from "@/features/landing/Hero";
import { HowItWorks } from "@/features/landing/HowItWorks";
import { Social } from "@/features/landing/Social";
import { SideNav } from "@/features/landing/SideNav";
import { SiteFooter } from "@/features/landing/SiteFooter";
import { SiteHeader } from "@/features/landing/SiteHeader";
import { Wallet } from "@/features/landing/Wallet";
import { getMarket } from "@/services/market";

// Live prices and returns are read again at most every five minutes.
export const revalidate = 300;

// Editorial and flat: a narrow side menu on desktop (a top bar on phones) and one column of bands, each with a hairline on top.
export default async function LandingPage() {
  const market = await getMarket();
  return (
    <div id="top">
      <SideNav />
      <div className="lg:pl-55">
        <SiteHeader className="lg:hidden" />
        <main className="mx-auto w-full max-w-305 px-5 lg:px-12.5">
          <Hero />
          <HowItWorks />
          <BuiltFor />
          <Baskets stockCount={market.stockCount} basketCount={market.basketCount} />
          <FeatureTiles />
          <Social />
          <Wallet />
          <Details />
          <FaqSection />
          <ClosingCta />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
