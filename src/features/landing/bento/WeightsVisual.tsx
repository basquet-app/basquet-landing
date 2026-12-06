const WEIGHTS = [
  { ticker: "NVDA", weight: 50, width: "w-1/2" },
  { ticker: "AMD", weight: 30, width: "w-3/10" },
  { ticker: "AVGO", weight: 20, width: "w-1/5" },
];

// Building a basket: each stock's share of it, as bars you'd drag.
export function WeightsVisual() {
  return (
    <ul className="flex w-full max-w-64 flex-col gap-3">
      {WEIGHTS.map((w) => (
        <li key={w.ticker} className="flex items-center gap-3">
          <span className="w-12 text-small font-semibold">{w.ticker}</span>
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-glass-3">
            <span className={`block h-full rounded-full bg-lime ${w.width}`} />
          </span>
          <span className="w-9 text-right text-small text-ink-2 tabular-nums">{w.weight}%</span>
        </li>
      ))}
    </ul>
  );
}
