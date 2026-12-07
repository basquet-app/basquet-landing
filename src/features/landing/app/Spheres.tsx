import { StockLogo } from "@/components/market/StockLogo";
import { cn } from "@/lib/cn";

// The app's overlapping stock logos (Spheres), sized by class.
export function Spheres({ tickers, className }: { tickers: string[]; className?: string }) {
  return (
    <span className="flex flex-none items-center">
      {tickers.map((t) => (
        <StockLogo key={t} ticker={t} className={cn("ring-2 ring-canvas not-first:-ml-2", className)} />
      ))}
    </span>
  );
}
