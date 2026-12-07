import type { ReactNode } from "react";
import { TILES } from "@/constants/landing";
import { HoverCard } from "./HoverCard";
import { Section } from "./Section";
import { Title } from "./Title";
import { AskVisual } from "./tiles/AskVisual";
import { GiftVisual } from "./tiles/GiftVisual";
import { RecurringVisual } from "./tiles/RecurringVisual";
import { SplitVisual } from "./tiles/SplitVisual";
import { WeekendVisual } from "./tiles/WeekendVisual";
import { WeightsVisual } from "./tiles/WeightsVisual";

const PICTURES: Record<(typeof TILES)[number]["key"], ReactNode> = {
  split: <SplitVisual scene />,
  weights: <WeightsVisual />,
  gift: <GiftVisual />,
  recurring: <RecurringVisual />,
  ask: <AskVisual />,
  weekend: <WeekendVisual />,
};

// Where each tile's picture and words sit on a four-column grid: two small tiles to a row, then a wide one, and again.
const PLACES = [
  { picture: "lg:col-start-1 lg:row-start-1", words: "lg:col-start-2 lg:row-start-1" },
  { picture: "lg:col-start-3 lg:row-start-1", words: "lg:col-start-4 lg:row-start-1" },
  { picture: "lg:col-span-2 lg:col-start-2 lg:row-start-2", words: "lg:col-start-4 lg:row-start-2" },
  { picture: "lg:col-start-1 lg:row-start-3", words: "lg:col-start-2 lg:row-start-3" },
  { picture: "lg:col-start-3 lg:row-start-3", words: "lg:col-start-4 lg:row-start-3" },
  { picture: "lg:col-span-2 lg:col-start-1 lg:row-start-4", words: "lg:col-start-3 lg:row-start-4" },
];

export function FeatureTiles() {
  return (
    <Section id="features">
      <Title title="One idea, one tap" fade="Everything a basket can do" className="reveal" />
      <ol className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-4 lg:gap-x-4 lg:gap-y-12">
        {TILES.map((t, i) => (
          <li key={t.key} className="contents">
            {/* The app screen sits in the middle of its tile at the app's own width, a little smaller on desktop, plays as it
                scrolls in, and leans toward the pointer. */}
            <div aria-hidden className={`reveal relative h-96 overflow-clip lg:h-72 rounded-lg bg-tile ${PLACES[i].picture}`}>
              <HoverCard className="flex h-full items-center justify-center rounded-lg p-6">
                <div className="flex w-80 flex-none scale-[0.85] justify-center lg:scale-[0.72]">{PICTURES[t.key]}</div>
              </HoverCard>
            </div>
            <div className={`reveal mb-8 flex flex-col gap-1 self-end lg:mb-0 ${PLACES[i].words}`}>
              <span className="text-small text-ink-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-body font-medium">{t.title}</h3>
              <p className="text-body text-ink-2">{t.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
