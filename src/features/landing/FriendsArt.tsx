import { Spheres } from "@/components/market/Spheres";
import { buttonClasses } from "@/components/ui/button-styles";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import type { Basket } from "@/types/basket";

// Pictures of the web app's feed post and live trades, drawn with the seeded demo people; nothing here is pressable.
export function ThesisArt({ basket }: { basket?: Basket }) {
  return (
    <div aria-hidden className="flex gap-3 rounded-md bg-glass-2 p-4">
      <Avatar name="Rohan Mehta" size="md" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="text-control"><span className="font-semibold">Rohan Mehta</span> <span className="text-ink-3">3h</span></span>
        <p className="text-body">Every model needs chips, clouds and memory. Building this one up monthly.</p>
        {basket ? (
          <span className="flex items-center gap-1.5 text-small text-ink-2">
            <Spheres items={basket.allocation.slice(0, 3)} size={20} />
            Bought <span className="font-semibold text-ink">{basket.name}</span>
            <Delta value={basket.returnPct} size="sm" />
          </span>
        ) : null}
        <span className="flex gap-2 text-small">
          {["💎 4", "🧠 2", "🔥 1"].map((r) => (
            <span key={r} className="rounded-full bg-glass-2 px-2.5 py-1 shadow-hairline">{r}</span>
          ))}
        </span>
      </div>
    </div>
  );
}

const PEOPLE = [
  { name: "Leo Park", action: "copied", time: "2m" },
  { name: "Sofia Reyes", action: "bought", time: "9m" },
  { name: "Kenji Sato", action: "bought", time: "21m" },
];

export function CopyArt({ baskets }: { baskets: Basket[] }) {
  if (!baskets.length) return null;
  return (
    <ul aria-hidden className="flex flex-col">
      {PEOPLE.map((p, i) => {
        const b = baskets[i % baskets.length];
        return (
          <li key={p.name} className="flex items-center gap-3 py-2">
            <Avatar name={p.name} size="md" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-control text-ink-2">
                <span className="font-semibold text-ink">{p.name.split(" ")[0]}</span> {p.action} <span className="font-semibold text-ink">{b.name}</span>
              </span>
              <span className="flex items-center gap-1.5 text-small text-ink-3">
                <Spheres items={b.allocation.slice(0, 3)} size={20} />
                <Delta value={b.returnPct} size="sm" />· {p.time}
              </span>
            </span>
            <span className={buttonClasses({ variant: "tertiary", size: "sm" })}>
              <Icon name="copy-trade" size={16} />
              Copy
            </span>
          </li>
        );
      })}
    </ul>
  );
}
