import { CountUp } from "./CountUp";

type NumbersProps = { stocks: number; baskets: number };

// Three numbers that count up as they come into view: what you can buy, how many ideas, and what the network costs you.
export function Numbers({ stocks, baskets }: NumbersProps) {
  if (!stocks || !baskets) return null;
  const items = [
    { value: <CountUp value={stocks} />, label: "stocks to pick from" },
    { value: <CountUp value={baskets} />, label: "baskets to start with" },
    { value: <CountUp value={0} prefix="$" />, label: "network fees" },
  ];
  return (
    <dl className="reveal mt-12 grid grid-cols-3 divide-x divide-line border-y border-line lg:mt-16">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1 px-4 py-6 first:pl-0 lg:px-6">
          <dt className="order-2 text-small text-ink-2">{item.label}</dt>
          <dd className="text-x-hero tabular-nums">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
