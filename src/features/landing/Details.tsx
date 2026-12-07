import { Icon } from "@/components/ui/Icon";
import { DETAILS } from "@/constants/landing";
import { Label } from "./Label";
import { Section } from "./Section";
import { Title } from "./Title";

// The small print as features: four tiles, each an icon, a title and the plain-words catch.
export function Details() {
  return (
    <Section id="details">
      <div className="reveal flex flex-col gap-8">
        <Label>Good to know</Label>
        <Title title="No small print" fade="What to know before you buy" />
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {DETAILS.map((d) => (
          <li key={d.title} className="reveal flex flex-col gap-4 rounded-lg bg-tile p-6">
            <span className="grid size-10 place-items-center rounded-full bg-lime/15 text-lime">
              <Icon name={d.icon} size={20} />
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-body font-medium">{d.title}</h3>
              <p className="text-body text-ink-2">{d.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
