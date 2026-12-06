import { STATS } from "@/constants/landing";
import { Container } from "./Container";

// Four facts true of every account, in one row with hairlines between them.
export function Stats() {
  return (
    <Container className="pt-14 lg:pt-20">
      <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.value} className="flex flex-col gap-1.5 px-2 text-center not-first:lg:border-l lg:border-line">
            <dt className="order-2 text-small text-ink-2">{s.label}</dt>
            <dd className="text-band-sm lg:text-band">{s.value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
