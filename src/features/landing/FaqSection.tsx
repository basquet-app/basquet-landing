import { SUPPORT_EMAIL } from "@/constants/landing";
import { FaqList } from "./FaqList";
import { Section } from "./Section";
import { Title } from "./Title";

// The title and a way to write in on the left half, the questions as one plain list on the right.
export function FaqSection() {
  return (
    <Section id="faq">
      <div className="reveal grid gap-10 lg:grid-cols-[1fr_516px] lg:gap-8">
        <div className="flex flex-col items-start gap-6">
          <Title title="Your questions, answered" fade="Everything you need to know" />
          <a href={`mailto:${SUPPORT_EMAIL}`} className="focus-ring flex h-9 items-center rounded-full bg-paper px-4 text-small font-semibold text-on-paper transition-opacity hover:opacity-85">
            Write to us
          </a>
        </div>
        <FaqList />
      </div>
    </Section>
  );
}
