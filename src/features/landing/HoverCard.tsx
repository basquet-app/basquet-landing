"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

// How far a card leans toward the pointer, in degrees, at its edges.
const LEAN = 5;

// A card with a soft light under the pointer and a slight lean toward it; both rest when the pointer leaves.
export function HoverCard({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const set = (vars: Record<string, string>) => Object.entries(vars).forEach(([k, v]) => ref.current?.style.setProperty(k, v));
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    set({ "--x": `${x * 100}%`, "--y": `${y * 100}%`, "--rx": `${(0.5 - y) * LEAN}deg`, "--ry": `${(x - 0.5) * LEAN}deg` });
  };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={() => set({ "--rx": "0deg", "--ry": "0deg" })} className={cn("spotlight lean relative", className)}>
      {children}
    </div>
  );
}
