import { Icon } from "@/components/ui/Icon";
import { TRUST } from "@/constants/landing";
import { Container } from "./Container";

export function TrustSection() {
  return (
    <Container className="pb-18 lg:pb-27">
      <ul className="grid gap-3.5 lg:grid-cols-3 lg:gap-4">
        {TRUST.map((t) => (
          <li key={t.title} className="glass glass-rim flex items-center gap-3 rounded-md p-4.5 lg:flex-col lg:items-start lg:gap-3 lg:rounded-lg lg:p-7">
            <span className="grid size-10 flex-none place-items-center rounded-full bg-glass-2 lg:size-12">
              <Icon name={t.icon} size={22} />
            </span>
            <span className="flex flex-col gap-1 lg:gap-3">
              <span className="text-body font-semibold lg:text-title">{t.title}</span>
              <span className="text-control text-ink-2 lg:text-lead">{t.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </Container>
  );
}
