import { AskBubble } from "@/components/social/AskBubble";
import { GiftCard } from "@/components/wallet/GiftCard";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import type { Basket } from "@/types/basket";
import { Container } from "./Container";
import { CopyArt, ThesisArt } from "./FriendsArt";
import { SectionIntro } from "./SectionIntro";

function Tile({ title, text, wide, children }: { title: string; text: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={cn("glass glass-rim flex flex-col gap-3 overflow-hidden rounded-lg p-5.5 lg:gap-3.5 lg:rounded-xl lg:p-8", wide ? "lg:col-span-7" : "lg:col-span-5")}>
      <h3 className="text-tile-sm lg:text-tile">{title}</h3>
      <p className="max-w-md text-lead text-ink-2">{text}</p>
      <div className="mt-auto pt-2">{children}</div>
    </div>
  );
}

export function FriendsSection({ baskets }: { baskets: Basket[] }) {
  const first = baskets[0]?.name ?? "Chip Kings";
  return (
    <Container id="friends" className="pb-18 lg:pb-27">
      <SectionIntro kicker="More than buying" title="Investing is better with friends." />
      <div className="mt-8 grid gap-3.5 md:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-5">
        <Tile wide title="Gift stocks like a gift card" text="Send $5 or more of any basket to an X handle or a link. If they’re new, the gift brings them in.">
          <div className="lg:ml-auto lg:w-90">
            <GiftCard from="niabuilds" to="leowatches" amount={25} basketName={first} message="Happy birthday! Your first basket is on me." status="pending" />
          </div>
        </Tile>
        <Tile title="Ask before you buy" text="Plain answers about any basket, stock or your own portfolio.">
          <div className="flex flex-col gap-3.5">
            <AskBubble role="user">Is {first} risky?</AskBubble>
            <AskBubble role="assistant">
              <p className="text-body">It swings more than the market because its stocks ride the same theme. Starting small and buying weekly smooths that out.</p>
              <p className="text-small text-ink-3">Not financial advice.</p>
            </AskBubble>
          </div>
        </Tile>
        <Tile title="See why people buy" text="Short theses from people you follow, with reactions instead of hype.">
          <ThesisArt basket={baskets[0]} />
        </Tile>
        <Tile wide title="Copy what your friends own" text="See trades as they happen, and copy a basket in one tap.">
          <CopyArt baskets={baskets.slice(1)} />
        </Tile>
      </div>
    </Container>
  );
}
