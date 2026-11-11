import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = { id?: string; className?: string; children: ReactNode };

// The landing column: 1200px on desktop, a 20px gutter on phones.
export function Container({ id, className, children }: ContainerProps) {
  return (
    <section id={id} className={cn("relative mx-auto w-full max-w-landing px-5 lg:px-6", className)}>
      {children}
    </section>
  );
}
