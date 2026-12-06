import { AroundPhone } from "@/features/landing/AroundPhone";
import { ClosingFrame } from "@/features/landing/ClosingFrame";
import { FaqSection } from "@/features/landing/FaqSection";
import { Features } from "@/features/landing/Features";
import { Hero } from "@/features/landing/Hero";
import { SiteFooter } from "@/features/landing/SiteFooter";
import { SiteHeader } from "@/features/landing/SiteHeader";
import { Stats } from "@/features/landing/Stats";

export default function LandingPage() {
  return (
    <div id="top" className="relative isolate">
      <SiteHeader />
      <main>
        <Hero />
        <Stats />
        <Features />
        <AroundPhone />
        <FaqSection />
        <ClosingFrame />
      </main>
      <SiteFooter />
    </div>
  );
}
