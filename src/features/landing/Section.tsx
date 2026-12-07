import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// One band of the page: a hairline on top and the same 96px above and below on desktop.
export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("scroll-mt-20 border-t border-line py-16 lg:py-24", className)}>
      {children}
    </section>
  );
}
