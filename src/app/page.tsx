import { Baskets } from "@/features/landing/Baskets";
import { BuiltFor } from "@/features/landing/BuiltFor";
import { FaqSection } from "@/features/landing/FaqSection";
import { FeatureTiles } from "@/features/landing/FeatureTiles";
import { Footnotes } from "@/features/landing/Footnotes";
import { Hero } from "@/features/landing/Hero";
import { SideNav } from "@/features/landing/SideNav";
import { SiteFooter } from "@/features/landing/SiteFooter";
import { SiteHeader } from "@/features/landing/SiteHeader";
import { Wallet } from "@/features/landing/Wallet";

// Editorial and flat: a narrow side menu on desktop (a top bar on phones) and one column of bands, each with a hairline on top.
export default function LandingPage() {
  return (
    <div id="top">
      <SideNav />
      <div className="lg:pl-55">
        <SiteHeader className="lg:hidden" />
        <main className="mx-auto w-full max-w-305 px-5 lg:px-12.5">
          <Hero />
          <BuiltFor />
          <Baskets />
          <FeatureTiles />
          <Wallet />
          <FaqSection />
          <Footnotes />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
