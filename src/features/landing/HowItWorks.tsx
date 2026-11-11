import { STEPS } from "@/constants/landing";
import { BasketScreen } from "@/features/phone/screens/BasketScreen";
import { BoughtScreen } from "@/features/phone/screens/BoughtScreen";
import { BuyScreen } from "@/features/phone/screens/BuyScreen";
import type { Basket } from "@/types/basket";
import { Container } from "./Container";
import { SectionIntro } from "./SectionIntro";

type HowItWorksProps = { basket: Basket };

// The three steps as the app shows them, following one basket; on phones they scroll sideways like the app's carousels.
export function HowItWorks({ basket }: HowItWorksProps) {
  const screens = [<BasketScreen key="basket" basket={basket} />, <BuyScreen key="buy" basket={basket} />, <BoughtScreen key="bought" basket={basket} />];
  return (
    <Container id="how-it-works" className="py-18 lg:py-27">
      <SectionIntro kicker="How it works" title="Three taps to a whole theme." />
      <ol className="-mx-5 mt-8 flex scrollbar-none snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-2 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex w-75 flex-none snap-start flex-col gap-5 lg:w-auto lg:items-center">
            {screens[i]}
            <div className="flex flex-col gap-2 lg:max-w-75">
              <span className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full border border-glass-line bg-glass-2 text-small font-semibold tabular-nums">{i + 1}</span>
                <h3 className="text-tile-sm">{s.title}</h3>
              </span>
              <p className="text-body text-ink-2">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Container>
  );
}
