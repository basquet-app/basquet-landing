import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Spheres } from "./Spheres";

// The app's basket row: overlapping logos, name and a line under it, with anything on the right.
export function BasketRow({ name, tickers, sub, end, className }: { name: string; tickers: string[]; sub: ReactNode; end?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Spheres tickers={tickers} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-control font-semibold">{name}</span>
        <span className="block truncate text-small text-ink-2">{sub}</span>
      </span>
      {end}
    </div>
  );
}
