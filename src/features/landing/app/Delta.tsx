import { cn } from "@/lib/cn";

// The app's coloured % change, with an optional period after it.
export function Delta({ value, period, className }: { value: number; period?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-0.75 text-small font-semibold whitespace-nowrap tabular-nums", value >= 0 ? "text-up" : "text-down", className)}>
      {value >= 0 ? "+" : "−"}
      {Math.abs(value).toFixed(2)}%{period ? <span className="ml-1 font-medium text-ink-2">{period}</span> : null}
    </span>
  );
}
