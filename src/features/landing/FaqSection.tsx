import { Icon } from "@/components/ui/Icon";
import { FAQ, SUPPORT_EMAIL } from "@/constants/landing";
import { Container } from "./Container";
import { SectionIntro } from "./SectionIntro";

// The title on the left, the questions as one list on the right. Native <details>, so it opens with the keyboard and works without JavaScript.
export function FaqSection() {
  return (
    <Container id="faq" className="pb-18 lg:pb-27">
      <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          <SectionIntro kicker="FAQ" title="Your questions," fade="answered." />
          <p className="text-body text-ink-2">
            Something else? Write to{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="focus-ring rounded-sm text-ink underline decoration-ink-3 underline-offset-4 hover:decoration-ink">
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-2.5">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i < 2} className="group rounded-md bg-surface px-5.5 py-4.5 shadow-hairline lg:px-6 lg:py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm text-section focus-ring">
                {f.q}
                <span className="grid size-7 flex-none place-items-center rounded-full bg-glass-2 text-ink-2 transition-transform duration-200 group-open:rotate-45">
                  <Icon name="plus" size={16} />
                </span>
              </summary>
              <p className="mt-2.5 text-body text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Container>
  );
}
