import { STEPS } from "@/constants/landing";
import type { Basket } from "@/types/basket";
import { Container } from "./Container";
import { SectionIntro } from "./SectionIntro";
import { AmountArt, BasketListArt, ShareArt } from "./StepArt";

export function HowItWorks({ baskets }: { baskets: Basket[] }) {
  // People share their winners, so the share card shows the best performer.
  const best = baskets.reduce<Basket | undefined>((top, b) => (!top || b.returnPct > top.returnPct ? b : top), undefined);
  const arts = [<BasketListArt key="list" baskets={baskets.slice(0, 3)} />, <AmountArt key="amount" />, <ShareArt key="share" basket={best} />];
  return (
    <Container id="how-it-works" className="py-18 lg:py-27">
      <SectionIntro kicker="How it works" title="Three taps to a whole theme." />
      <ol className="mt-8 grid gap-3.5 lg:mt-14 lg:grid-cols-3 lg:gap-5">
        {STEPS.map((s, i) => (
          <li key={s.title} className="glass glass-rim flex flex-col gap-3 overflow-hidden rounded-lg p-5.5 lg:min-h-95 lg:gap-3.5 lg:rounded-xl lg:p-7">
            <span className="grid size-9 place-items-center rounded-full border border-glass-line bg-glass-2 text-control font-semibold tabular-nums">{i + 1}</span>
            <h3 className="text-tile-sm lg:text-status">{s.title}</h3>
            <p className="text-lead text-ink-2">{s.text}</p>
            <div className="mt-auto pt-2">{arts[i]}</div>
          </li>
        ))}
      </ol>
    </Container>
  );
}
