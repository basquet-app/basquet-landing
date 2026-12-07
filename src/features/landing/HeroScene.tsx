import { StockLogo } from "@/components/market/StockLogo";
import { cn } from "@/lib/cn";

// AI Chips as the app has it (35 / 25 / 20 / 20), split across $5. Each logo starts at its own spot above the card.
const ROWS = [
  { ticker: "NVDA", name: "NVIDIA", amount: "$1.75", bar: "w-7/20", from: "[--from-x:-75px] [--from-y:-125px] lg:[--from-x:-150px] lg:[--from-y:-250px]", delay: "[animation-delay:0ms]" },
  { ticker: "AVGO", name: "Broadcom", amount: "$1.25", bar: "w-1/4", from: "[--from-x:60px] [--from-y:-150px] lg:[--from-x:120px] lg:[--from-y:-300px]", delay: "[animation-delay:350ms]" },
  { ticker: "AMD", name: "AMD", amount: "$1.00", bar: "w-1/5", from: "[--from-x:-20px] [--from-y:-165px] lg:[--from-x:-40px] lg:[--from-y:-330px]", delay: "[animation-delay:700ms]" },
  { ticker: "MU", name: "Micron", amount: "$1.00", bar: "w-1/5", from: "[--from-x:85px] [--from-y:-110px] lg:[--from-x:170px] lg:[--from-y:-220px]", delay: "[animation-delay:1050ms]" },
];

// Other stocks floating faintly around the basket: everything you could put in one.
const DRIFTING = [
  { ticker: "TSLA", place: "top-6 left-4", delay: "[animation-delay:-1s]" },
  { ticker: "AAPL", place: "top-0 right-10", delay: "[animation-delay:-3s]" },
  { ticker: "META", place: "top-28 right-0", delay: "[animation-delay:-2s]" },
  { ticker: "GOOGL", place: "top-36 left-0", delay: "[animation-delay:-4s]" },
  { ticker: "ANT", place: "bottom-32 left-0", delay: "[animation-delay:-5s]" },
];

// The idea in one picture: stocks drop one by one into a $5 basket, which adds up and is ready to buy, on a loop.
// Without motion it shows the finished basket.
export function HeroScene() {
  return (
    <div aria-hidden className="relative mx-auto h-112 w-full max-w-md">
      {DRIFTING.map((d) => (
        <span key={d.ticker} className={cn("absolute opacity-40 motion-safe:animate-drift", d.place, d.delay)}>
          <StockLogo ticker={d.ticker} className="size-9" />
        </span>
      ))}
      <div className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-80 rounded-xl bg-tile-2 p-5 shadow-float ring-1 ring-line">
        <div className="flex items-baseline justify-between">
          <span>
            <span className="block text-body font-semibold">AI Chips</span>
            <span className="block text-caption text-ink-2">4 stocks · one tap</span>
          </span>
          <span className="text-section tabular-nums">$5.00</span>
        </div>
        <ul className="mt-4 flex flex-col gap-3">
          {ROWS.map((r) => (
            <li key={r.ticker} className="flex items-center gap-3">
              <span className={cn("relative z-10 motion-safe:animate-land", r.from, r.delay)}>
                <StockLogo ticker={r.ticker} className="size-8" />
              </span>
              <span className={cn("flex flex-1 items-center gap-3 motion-safe:animate-fill", r.delay)}>
                <span className="flex-1">
                  <span className="block text-small font-medium">{r.name}</span>
                  <span className="mt-1 block h-1 rounded-full bg-glass-3">
                    <span className={cn("block h-full rounded-full bg-lime", r.bar)} />
                  </span>
                </span>
                <span className="text-small tabular-nums">{r.amount}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-line pt-3 text-caption text-ink-2 motion-safe:animate-ready">
          <span>Network fee</span>
          <span className="text-ink">$0.00</span>
        </div>
        <div className="mt-3 flex h-10 items-center justify-center rounded-full bg-lime text-small font-semibold text-on-lime motion-safe:animate-ready">Buy $5</div>
      </div>
    </div>
  );
}
