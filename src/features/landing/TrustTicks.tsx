import { Icon } from "@/components/ui/Icon";
import { TRUST_TICKS } from "@/constants/landing";

export function TrustTicks() {
  return (
    <ul className="mt-6 flex flex-wrap justify-center gap-4 lg:mt-11 lg:justify-start lg:gap-7">
      {TRUST_TICKS.map((t) => (
        <li key={t} className="flex items-center gap-2 text-control font-medium text-ink-2">
          <span className="grid size-5.5 place-items-center rounded-full border border-glass-line bg-glass-2 text-lime">
            <Icon name="check" size={13} strokeWidth={2.2} />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}
