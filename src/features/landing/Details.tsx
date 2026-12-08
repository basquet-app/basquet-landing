import { Glyph } from "@/components/ui/Glyph";
import { DETAILS } from "@/constants/landing";
import { Label } from "./Label";
import { Section } from "./Section";
import { Title } from "./Title";

// The small print as features: the title on the left, four points on hairlines to its right, each a tinted icon and its catch.
export function Details() {
  return (
    <Section id="details">
      <div className="grid gap-12 lg:grid-cols-[328px_1fr] lg:gap-4">
        <div className="reveal flex flex-col gap-8">
          <Label>Good to know</Label>
          <Title title="No small print" fade="What to know before you buy" />
        </div>
        <ul className="grid gap-x-12 sm:grid-cols-2 lg:pl-12">
          {DETAILS.map((d) => (
            <li key={d.title} className="reveal flex gap-4 border-t border-line pt-6 pb-10 first:border-t-0 first:pt-0 sm:nth-2:border-t-0 sm:nth-2:pt-0">
              <Glyph icon={d.icon} tone={d.tone} />
              <div className="flex flex-col gap-1.5 pt-2">
                <h3 className="text-lead font-medium">{d.title}</h3>
                <p className="text-body text-ink-2">{d.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
