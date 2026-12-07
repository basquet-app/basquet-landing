import { Icon } from "@/components/ui/Icon";
import { SOCIAL_POINTS } from "@/constants/social";
import { Label } from "./Label";
import { Section } from "./Section";
import { FeedCard } from "./social/FeedCard";
import { Title } from "./Title";

// The social side: what friends do shows up in your feed, and you can copy, earn from or gift a basket.
export function Social() {
  return (
    <Section id="social">
      <div className="reveal grid gap-10 lg:grid-cols-2 lg:gap-4">
        <div className="flex flex-col justify-between gap-10">
          <div className="flex flex-col gap-8">
            <Label>Social</Label>
            <Title title="Better with friends" fade="See what they buy, copy it in a tap" />
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {SOCIAL_POINTS.map((p) => (
              <li key={p.title} className="flex gap-3 py-4">
                <Icon name={p.icon} size={18} className="mt-0.5 flex-none" />
                <span className="flex flex-col gap-0.5">
                  <span className="text-body font-medium">{p.title}</span>
                  <span className="text-small text-ink-2">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden className="flex items-center justify-center rounded-lg bg-tile px-6 py-10 lg:py-14">
          <FeedCard />
        </div>
      </div>
    </Section>
  );
}
