import { Backdrop } from "@/components/brand/Backdrop";
import { BasketsSection } from "@/features/landing/BasketsSection";
import { FaqSection } from "@/features/landing/FaqSection";
import { FriendsSection } from "@/features/landing/FriendsSection";
import { GetAppBand } from "@/features/landing/GetAppBand";
import { Hero } from "@/features/landing/Hero";
import { HowItWorks } from "@/features/landing/HowItWorks";
import { SiteFooter } from "@/features/landing/SiteFooter";
import { SiteHeader } from "@/features/landing/SiteHeader";
import { TrustSection } from "@/features/landing/TrustSection";
import { listBaskets, pickShowcase } from "@/services/baskets";

export default async function LandingPage() {
  const showcase = pickShowcase(await listBaskets(), 4);
  return (
    <div id="top" className="relative isolate overflow-hidden">
      <Backdrop className="-z-10" />
      <SiteHeader />
      <main>
        <Hero featured={showcase[0]} />
        <HowItWorks baskets={showcase} />
        <BasketsSection baskets={showcase} />
        <FriendsSection baskets={showcase} />
        <TrustSection />
        <FaqSection />
        <GetAppBand />
      </main>
      <SiteFooter />
    </div>
  );
}
