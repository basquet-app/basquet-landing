const ROWS = [
  { ticker: "SPCX", weight: "40%", amount: "$2.00", dot: "bg-stock-1" },
  { ticker: "TSLA", weight: "35%", amount: "$1.75", dot: "bg-stock-2" },
  { ticker: "MSTR", weight: "25%", amount: "$1.25", dot: "bg-stock-3" },
];

// The buy panel's "Your $5 buys" split for the Moonshots basket, as the app shows it.
export function SplitVisual() {
  return (
    <div className="w-full max-w-sm rounded-md bg-glass-2 p-4 shadow-hairline">
      <p className="text-small text-ink-2">Your $5 buys</p>
      <ul className="mt-2">
        {ROWS.map((r) => (
          <li key={r.ticker} className="flex items-center gap-3 border-line py-2.5 not-first:border-t">
            <span className={`size-7 flex-none rounded-full ${r.dot}`} />
            <span className="flex-1">
              <span className="block text-control font-semibold">{r.ticker}</span>
              <span className="block text-caption text-ink-3">{r.weight}</span>
            </span>
            <span className="text-control font-semibold tabular-nums">{r.amount}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex h-10 items-center justify-center rounded-full bg-lime text-control font-semibold text-on-lime">Buy $5</div>
    </div>
  );
}
