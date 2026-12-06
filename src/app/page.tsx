import { ClosingFrame } from "@/features/landing/ClosingFrame";
import { FaqSection } from "@/features/landing/FaqSection";
import { Hero } from "@/features/landing/Hero";
import { SiteFooter } from "@/features/landing/SiteFooter";
import { SiteHeader } from "@/features/landing/SiteHeader";
import { Steps } from "@/features/landing/Steps";

export default function LandingPage() {
  return (
    <div id="top" className="relative isolate">
      <SiteHeader />
      <main>
        <Hero />
        <Steps />
        <FaqSection />
        <ClosingFrame />
      </main>
      <SiteFooter />
    </div>
  );
}
