import { AskVisual } from "./bento/AskVisual";
import { BentoCard } from "./bento/BentoCard";
import { GiftVisual } from "./bento/GiftVisual";
import { SplitVisual } from "./bento/SplitVisual";
import { WeekendVisual } from "./bento/WeekendVisual";
import { WeightsVisual } from "./bento/WeightsVisual";
import { Container } from "./Container";
import { SectionIntro } from "./SectionIntro";

// What you can do, as a bento grid: each card shows a small piece of the real app.
export function Features() {
  return (
    <Container id="features" className="py-18 lg:py-27">
      <SectionIntro kicker="Features" title="One idea, one tap." fade="Every stock inside." center />
      <ul className="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-3 lg:gap-4">
        <BentoCard title="Buy a whole basket" text="Your money is split across every stock in the basket and bought in one go. We pay the network fees." className="lg:col-span-2">
          <SplitVisual />
        </BentoCard>
        <BentoCard title="Send it as a gift" text="Send a basket to a friend with a link. They claim it in one tap, even if they’re new.">
          <GiftVisual />
        </BentoCard>
        <BentoCard title="Build your own" text="Pick the stocks, set the weights and share it. When others buy it, you earn a small creator fee.">
          <WeightsVisual />
        </BentoCard>
        <BentoCard title="Open on weekends" text="Stocks on Base trade every day, so you can buy while Nasdaq is closed.">
          <WeekendVisual />
        </BentoCard>
        <BentoCard title="Ask about anything" text="Ask about a basket or a stock in plain words. It explains, and you decide.">
          <AskVisual />
        </BentoCard>
      </ul>
    </Container>
  );
}
