import { FOOTNOTES } from "@/constants/landing";
import { Section } from "./Section";

// The small print the numbers above point to.
export function Footnotes() {
  return (
    <Section>
      <ol className="reveal flex flex-col gap-3 text-x-note text-ink-2">
        {FOOTNOTES.map((n, i) => (
          <li key={n}>
            {i + 1}. {n}
          </li>
        ))}
      </ol>
    </Section>
  );
}
