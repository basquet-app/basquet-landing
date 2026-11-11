import { Icon } from "@/components/ui/Icon";
import { FAQ } from "@/constants/landing";
import { Container } from "./Container";
import { SectionIntro } from "./SectionIntro";

// Native <details>, so it opens with the keyboard and works without JavaScript.
export function FaqSection() {
  return (
    <Container id="faq" className="pb-18 lg:pb-27">
      <SectionIntro kicker="FAQ" title="Questions, answered." />
      <div className="mt-6 grid items-start gap-3.5 lg:mt-12 lg:grid-cols-2 lg:gap-4">
        {FAQ.map((f, i) => (
          <details key={f.q} open={i < 2} className="glass glass-rim group rounded-md px-5.5 py-5 lg:px-7 lg:py-6.5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-sm text-section focus-ring">
              {f.q}
              <span className="flex-none text-ink-3 transition-transform duration-200 group-open:rotate-45">
                <Icon name="plus" size={20} />
              </span>
            </summary>
            <p className="mt-2.5 text-body text-ink-2">{f.a}</p>
          </details>
        ))}
      </div>
    </Container>
  );
}
