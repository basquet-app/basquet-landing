import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

const TABS: IconName[] = ["home", "basket", "pie", "users", "bell"];

// The app's floating glass tab bar: round icons, the active one solid lime.
export function PhoneTabBar({ active = 0 }: { active?: number }) {
  return (
    <div className="glass glass-rim flex gap-1 rounded-full p-1.5">
      {TABS.map((icon, i) => (
        <span key={icon} className={cn("grid size-10 place-items-center rounded-full", i === active ? "bg-lime text-on-lime" : "text-ink-2")}>
          <Icon name={icon} size={19} />
        </span>
      ))}
    </div>
  );
}
