import { Icon } from "@/components/ui/Icon";
import { FACTS } from "@/constants/landing";
import { PhoneShot } from "./Devices";
import { Label } from "./Label";
import { Section } from "./Section";
import { Title } from "./Title";

// Three columns: the label and title on the left, the iPhone app in the middle, a line and the facts as rows on the right.
export function BuiltFor() {
  return (
    <Section id="iphone">
      <div className="reveal grid gap-10 lg:grid-cols-[328px_1fr_328px] lg:gap-4">
        <div className="flex flex-col gap-8">
          <Label>Basquet</Label>
          <Title title="Built for $5" fade="Every stock in one tap" />
        </div>
        <div className="flex justify-center rounded-lg bg-tile px-6 py-10">
          <PhoneShot />
        </div>
        <div className="flex flex-col justify-between gap-10">
          <p className="text-body text-ink-2">Pick an idea and buy every stock in it at once, on the web or on your iPhone. Sell whenever you like.</p>
          <ul className="divide-y divide-line border-y border-line">
            {FACTS.map((f) => (
              <li key={f.title} className="flex items-center gap-3 py-3.5 text-body">
                <Icon name={f.icon} size={18} />
                {f.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
