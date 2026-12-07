import { FOOTNOTES } from "@/constants/landing";

// The small print the numbers above point to, at the foot of the page with the rest of the legal text.
export function Footnotes() {
  return (
    <ol className="flex max-w-3xl flex-col gap-1.5">
      {FOOTNOTES.map((n, i) => (
        <li key={n}>
          {i + 1}. {n}
        </li>
      ))}
    </ol>
  );
}
