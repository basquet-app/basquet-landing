import { cn } from "@/lib/cn";
import { Orb } from "./Orb";

// Basquet's logo as an object: three glass balls, biggest first, sitting in a dark chrome bowl.
export function BowlArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 330 280" aria-hidden className={cn("overflow-visible", className)}>
      <defs>
        <linearGradient id="bowl-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="[stop-color:var(--surface-3)]" />
          <stop offset="55%" className="[stop-color:var(--surface)]" />
          <stop offset="100%" className="[stop-color:var(--canvas)]" />
        </linearGradient>
        <linearGradient id="bowl-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" className="[stop-color:var(--paper)] [stop-opacity:0]" />
          <stop offset="24%" className="[stop-color:var(--paper)] [stop-opacity:0.16]" />
          <stop offset="42%" className="[stop-color:var(--paper)] [stop-opacity:0.05]" />
          <stop offset="62%" className="[stop-color:var(--paper)] [stop-opacity:0]" />
          <stop offset="92%" className="[stop-color:var(--paper)] [stop-opacity:0.06]" />
          <stop offset="100%" className="[stop-color:var(--paper)] [stop-opacity:0]" />
        </linearGradient>
      </defs>
      <ellipse cx="165" cy="132" rx="135" ry="16" className="fill-canvas" />
      <Orb tone="lime" x="38" y="48" width="112" height="112" />
      <Orb x="148" y="62" width="86" height="86" />
      <Orb x="232" y="84" width="60" height="60" />
      <path d="M30 132h270a135 135 0 0 1-270 0z" fill="url(#bowl-body)" />
      <path d="M30 132h270a135 135 0 0 1-270 0z" fill="url(#bowl-sheen)" />
      <path d="M30 132h270" className="stroke-glass-3" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
