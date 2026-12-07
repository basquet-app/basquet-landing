import { Icon } from "@/components/ui/Icon";
import { UiCard } from "./UiCard";

// Ask as a short chat: a question, the start of the answer, and the box to ask the next one.
export function AskVisual() {
  return (
    <UiCard className="flex flex-col gap-2.5">
      <p className="self-end rounded-md rounded-br-xs bg-lime px-3 py-2 text-caption text-on-lime">What’s inside Moonshots?</p>
      <div className="flex items-end gap-2">
        <span className="grid size-6 flex-none place-items-center rounded-full bg-lime text-on-lime">
          <Icon name="sparkle" size={12} />
        </span>
        <p className="rounded-md rounded-bl-xs bg-glass-2 px-3 py-2 text-caption text-ink-2">Three stocks: SpaceX at 40%, Tesla at 35% and Strategy at 25%.</p>
      </div>
      <div className="mt-1 flex items-center gap-2 rounded-full bg-glass-2 py-1.5 pr-1.5 pl-3.5 text-caption text-ink-3">
        <span className="flex-1">Ask about any basket</span>
        <span className="grid size-6 place-items-center rounded-full bg-paper text-on-paper">
          <Icon name="arrow-up" size={12} />
        </span>
      </div>
    </UiCard>
  );
}
