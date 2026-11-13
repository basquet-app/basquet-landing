import type { ReactNode } from "react";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { cn } from "@/lib/cn";
import type { Basket } from "@/types/basket";

type CalloutProps = { className: string; line?: "up" | "down"; children: ReactNode };

// A small frosted label pinned to the frame by a fading hairline and a dot, like a reading on an instrument.
function Callout({ className, line = "down", children }: CalloutProps) {
  const stem = (
    <span aria-hidden className="flex flex-col items-center">
      <span className="callout-line h-12" />
      <span className="size-2 rounded-full bg-lime ring-4 ring-lime/15" />
    </span>
  );
  return (
    <div className={cn("absolute z-10 hidden flex-col items-center gap-0 xl:flex", line === "up" && "flex-col-reverse", className)}>
      <div className="glass glass-rim rounded-sm px-3.5 py-2.5 text-left">{children}</div>
      <span className={cn(line === "up" && "rotate-180")}>{stem}</span>
    </div>
  );
}

// Live numbers around the headline, from the basket doing best this week; wide screens only, where they clear the headline.
export function HeroCallouts({ lead }: { lead: Basket }) {
  return (
    <>
      <Callout className="top-1/8 left-1/20">
        <span className="flex items-center gap-2.5">
          <Spheres items={lead.allocation.slice(0, 3)} size={24} />
          <span>
            <span className="block text-caption text-ink-2">{lead.name}</span>
            <Delta value={lead.returnPct} size="sm" />
          </span>
        </span>
      </Callout>
      <Callout className="top-1/6 right-1/20">
        <span className="block text-caption text-ink-2">Network fees</span>
        <span className="block text-control font-semibold">$0.00 · gas-free</span>
      </Callout>
      <Callout className="bottom-1/4 left-1/8" line="up">
        <span className="block text-caption text-ink-2">Gift a basket</span>
        <span className="block text-control font-semibold">They claim it with a link</span>
      </Callout>
      <Callout className="right-1/12 bottom-1/3" line="up">
        <span className="block text-caption text-ink-2">{lead.allocation.length} stocks</span>
        <span className="block text-control font-semibold">One tap, one basket</span>
      </Callout>
    </>
  );
}
