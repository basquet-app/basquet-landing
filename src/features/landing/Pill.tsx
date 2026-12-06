import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// A small label above a heading: a lime dot and a word or two, on frosted glass.
export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full bg-glass-2 px-3 py-1 text-small font-medium text-ink-2 shadow-hairline backdrop-blur-md", className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-lime" />
      {children}
    </span>
  );
}
