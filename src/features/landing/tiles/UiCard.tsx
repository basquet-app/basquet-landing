import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// The one card every tile picture is drawn on: a neutral grey panel a step lighter than the tile, with a hairline and a soft shadow.
export function UiCard({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("w-full max-w-60 rounded-lg bg-tile-2 p-4 shadow-float ring-1 ring-line", className)}>{children}</div>;
}
