import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// The one surface every picture is drawn on: a piece of the app's own screen, black with a hairline and a soft shadow.
export function UiCard({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("w-full max-w-80 rounded-lg bg-canvas p-4 shadow-float ring-1 ring-line", className)}>{children}</div>;
}
