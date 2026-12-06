import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Pill } from "./Pill";

type SectionIntroProps = { kicker: string; title: ReactNode; fade?: ReactNode; text?: string; center?: boolean; className?: string };

// A section's label pill, its heading (a second line fading to grey) and an optional line under it.
export function SectionIntro({ kicker, title, fade, text, center, className }: SectionIntroProps) {
  return (
    <div className={cn("flex flex-col gap-4 lg:gap-5", center ? "items-center text-center" : "items-start", className)}>
      <Pill>{kicker}</Pill>
      <h2 className="max-w-3xl text-headline-sm text-balance lg:text-headline">
        {title}
        {fade ? (
          <>
            <br />
            <span className="text-ink-3">{fade}</span>
          </>
        ) : null}
      </h2>
      {text ? <p className="max-w-xl text-lead text-ink-2 lg:text-intro">{text}</p> : null}
    </div>
  );
}
