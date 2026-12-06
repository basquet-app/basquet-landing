import { Icon } from "@/components/ui/Icon";
import { STEPS } from "@/constants/landing";
import { Container } from "./Container";
import { SectionIntro } from "./SectionIntro";

// How it works in three steps, side by side on desktop and stacked on phones.
export function Steps() {
  return (
    <Container id="how-it-works" className="py-18 lg:py-27">
      <SectionIntro kicker="How it works" title="Three steps to your first basket" />
      <ol className="mt-8 grid gap-3 md:grid-cols-3 lg:mt-12 lg:gap-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex flex-col gap-5 rounded-lg bg-surface p-6 shadow-hairline lg:p-7">
            <div className="flex items-center justify-between">
              <span className="text-caption font-semibold text-ink-3 tabular-nums">0{i + 1}</span>
              <span className="grid size-9 place-items-center rounded-full bg-glass-2 text-lime shadow-hairline">
                <Icon name={s.icon} size={18} />
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-tile-sm">{s.title}</h3>
              <p className="text-body text-ink-2">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Container>
  );
}
