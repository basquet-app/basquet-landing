import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionIntroProps = { kicker: string; title: ReactNode; className?: string };

export function SectionIntro({ kicker, title, className }: SectionIntroProps) {
  return (
    <div className={cn("flex flex-col gap-3 lg:gap-3.5", className)}>
      <span className="text-control font-semibold tracking-wide text-lime">{kicker}</span>
      <h2 className="max-w-3xl text-headline-sm text-balance lg:text-headline">{title}</h2>
    </div>
  );
}
