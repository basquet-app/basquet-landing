import type { SVGProps } from "react";
import { cn } from "@/lib/cn";

type Tone = "silver" | "lime";
type OrbProps = SVGProps<SVGSVGElement> & { tone?: Tone };

// The body's light, from a bright spot at the top left into the dark at the far edge.
const BODY: Record<Tone, string[]> = {
  silver: ["[stop-color:var(--paper)] [stop-opacity:0.95]", "[stop-color:var(--ink-2)] [stop-opacity:0.55]", "[stop-color:var(--surface-3)] [stop-opacity:0.7]", "[stop-color:var(--canvas)] [stop-opacity:0.95]"],
  lime: ["[stop-color:var(--paper)]", "[stop-color:var(--lime)]", "[stop-color:var(--lime-pressed)]", "[stop-color:var(--on-lime)]"],
};
const OFFSETS = ["0%", "28%", "68%", "100%"];

// A glass ball, one of the three in Basquet's bowl: a lit body, a rim of light, a soft highlight and the room reflected underneath.
export function Orb({ tone = "silver", className, ...svg }: OrbProps) {
  const id = `orb-${tone}`;
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn("overflow-visible", className)} {...svg}>
      <defs>
        <radialGradient id={`${id}-body`} cx="34%" cy="28%" r="78%">
          {OFFSETS.map((offset, i) => (
            <stop key={offset} offset={offset} className={BODY[tone][i]} />
          ))}
        </radialGradient>
        <radialGradient id={`${id}-rim`} cx="50%" cy="50%" r="50%">
          <stop offset="78%" className="[stop-color:var(--paper)] [stop-opacity:0]" />
          <stop offset="100%" className="[stop-color:var(--paper)] [stop-opacity:0.32]" />
        </radialGradient>
        <filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      <circle cx="50" cy="50" r="48" fill={`url(#${id}-body)`} />
      <circle cx="50" cy="50" r="48" fill={`url(#${id}-rim)`} />
      <ellipse cx="35" cy="27" rx="14" ry="8" transform="rotate(-32 35 27)" filter={`url(#${id}-soft)`} className="fill-paper opacity-80" />
      <ellipse cx="60" cy="80" rx="20" ry="6" filter={`url(#${id}-soft)`} className={tone === "lime" ? "fill-paper opacity-25" : "fill-lime opacity-20"} />
    </svg>
  );
}
