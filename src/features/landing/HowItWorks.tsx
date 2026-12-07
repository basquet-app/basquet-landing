"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { STEPS } from "@/constants/landing";
import { cn } from "@/lib/cn";
import { HoldScreen } from "./how/HoldScreen";
import { PickScreen } from "./how/PickScreen";
import { Section } from "./Section";
import { SplitVisual } from "./tiles/SplitVisual";
import { Title } from "./Title";

const SCREENS: Record<(typeof STEPS)[number]["key"], ReactNode> = { pick: <PickScreen />, buy: <SplitVisual full />, hold: <HoldScreen /> };

// The steps scroll past on the left while one panel stays pinned on the right and swaps to the step in the middle of the
// screen. On phones each step shows its own panel underneath instead.
export function HowItWorks() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(steps.current.indexOf(e.target as HTMLLIElement))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <Section id="how">
      <Title title="How it works" fade="Three steps, about a minute" className="reveal" />
      <div className="mt-12 grid gap-10 lg:mt-4 lg:grid-cols-2 lg:gap-4">
        <ol className="flex flex-col gap-12 lg:gap-0">
          {STEPS.map((s, i) => (
            <li key={s.key} ref={(el) => void (steps.current[i] = el)} className="flex flex-col justify-center gap-6 lg:min-h-[45vh]">
              <div className={cn("flex flex-col gap-2 transition-opacity duration-500 lg:max-w-sm", i === active ? "lg:opacity-100" : "lg:opacity-30")}>
                <span className="text-small text-ink-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-x-head">{s.title}</h3>
                <p className="text-body text-ink-2">{s.text}</p>
              </div>
              <div aria-hidden className="flex justify-center rounded-lg bg-tile px-6 py-10 lg:hidden">
                {SCREENS[s.key]}
              </div>
            </li>
          ))}
        </ol>
        <div aria-hidden className="hidden lg:block">
          <div className="sticky top-[20vh] grid h-[60vh] place-items-center overflow-clip rounded-lg bg-tile">
            {STEPS.map((s, i) => (
              <div key={s.key} className={cn("col-start-1 row-start-1 flex w-full justify-center px-6 transition duration-700 ease-snappy", i === active ? "opacity-100" : i < active ? "-translate-y-8 opacity-0" : "translate-y-8 opacity-0")}>
                {SCREENS[s.key]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
