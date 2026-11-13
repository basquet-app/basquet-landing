"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { FEATURES } from "@/constants/landing";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { SectionIntro } from "./SectionIntro";

// How it works as slim panels: on desktop the one you point at (or focus) opens wide and the rest fold to a spine;
// on phones they stack, all open.
export function FeaturePanels() {
  const [active, setActive] = useState(0);
  return (
    <Container id="how-it-works" className="pb-18 lg:pb-27">
      <SectionIntro kicker="How it works" title="Pick it. Buy it. Share it." />
      <ul className="mt-8 flex flex-col gap-3 lg:mt-12 lg:h-105 lg:flex-row">
        {FEATURES.map((f, i) => {
          const open = i === active;
          return (
            <li
              key={f.title}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-label={f.title}
              className={cn(
                "group relative isolate flex min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-lg p-6 shadow-hairline outline-none focus-ring",
                "transition-[flex-grow,background-color] duration-500 ease-snappy lg:flex-1",
                open ? "haze grain lg:grow-[3.5]" : "bg-surface lg:cursor-pointer",
              )}
            >
              <div className="relative z-10 flex items-start justify-between gap-4">
                <span className="text-caption font-semibold text-ink-3 tabular-nums">0{i + 1}</span>
                <span className={cn("grid size-9 place-items-center rounded-full shadow-hairline", open ? "bg-lime text-on-lime" : "bg-glass-2 text-ink-2")}>
                  <Icon name={f.icon} size={18} />
                </span>
              </div>
              {/* Folded on desktop, the title runs up the spine. */}
              <span className={cn("relative z-10 hidden text-section whitespace-nowrap text-ink-2 [writing-mode:vertical-rl] rotate-180", !open && "lg:block")}>{f.title}</span>
              <div className={cn("relative z-10 flex flex-col gap-2 lg:w-80", !open && "lg:hidden")}>
                <h3 className="text-tile-sm lg:text-tile">{f.title}</h3>
                <p className="max-w-md text-body text-ink-2">{f.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
