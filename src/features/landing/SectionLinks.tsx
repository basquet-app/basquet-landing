"use client";
import { NAV_LINKS } from "@/constants/landing";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

const IDS = NAV_LINKS.map((l) => l.href.split("#")[1]);

// The side nav's section links, the one you're reading lit up.
export function SectionLinks() {
  const active = useActiveSection(IDS);
  return (
    <ul className="flex flex-col">
      {NAV_LINKS.map((l, i) => {
        const current = IDS[i] === active;
        return (
          <li key={l.href}>
            <a href={l.href} aria-current={current ? "location" : undefined} className={cn("focus-ring block rounded-sm py-0.75 text-lead transition-colors hover:text-ink", current ? "text-ink" : "text-ink-2")}>
              {l.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
