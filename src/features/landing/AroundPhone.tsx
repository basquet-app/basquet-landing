import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { AROUND_PHONE } from "@/constants/landing";
import { Container } from "./Container";
import { FloatingOrbs } from "./FloatingOrbs";
import { SectionIntro } from "./SectionIntro";

type Item = (typeof AROUND_PHONE)[number];

// Two balls just behind the phone: lime above its right shoulder, silver low on the left.
const PHONE_ORBS = [
  { tone: "lime" as const, className: "top-0 right-[29%] size-24" },
  { className: "bottom-8 left-[30%] size-16 [animation-delay:-4s]" },
];

function Feature({ item }: { item: Item }) {
  return (
    <li className="flex flex-col gap-2.5">
      <span className="grid size-9 place-items-center rounded-full bg-glass-2 text-lime shadow-hairline">
        <Icon name={item.icon} size={18} />
      </span>
      <h3 className="text-section">{item.title}</h3>
      <p className="text-body text-ink-2">{item.text}</p>
    </li>
  );
}

// The iPhone app in the middle with what comes after the first buy around it: two features each side on desktop, below it on phones.
export function AroundPhone() {
  const [left, right] = [AROUND_PHONE.slice(0, 2), AROUND_PHONE.slice(2)];
  return (
    <Container className="pb-18 lg:pb-27">
      <SectionIntro kicker="iPhone app" title="Your baskets," fade="in your pocket." center />
      <div className="relative mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
        <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
        <FloatingOrbs orbs={PHONE_ORBS} className="-z-10 hidden lg:block" />
        <ul className="order-2 grid gap-8 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:text-right lg:[&>li]:items-end">
          {left.map((item) => (
            <Feature key={item.title} item={item} />
          ))}
        </ul>
        <figure className="order-1 mx-auto w-60 rounded-xl bg-canvas p-1.5 shadow-float ring-1 ring-glass-line lg:order-2 lg:w-72">
          <Image src="/screens/ios-home.jpg" alt="Home in the Basquet iPhone app: your balance and a basket to start with" width={598} height={1300} sizes="288px" className="block h-auto w-full rounded-lg" />
        </figure>
        <ul className="order-3 grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
          {right.map((item) => (
            <Feature key={item.title} item={item} />
          ))}
        </ul>
      </div>
    </Container>
  );
}
