import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BentoCardProps = { title: string; text: string; children: ReactNode; className?: string };

// One feature: a small piece of the real app on top, what it does underneath.
export function BentoCard({ title, text, children, className }: BentoCardProps) {
  return (
    <li className={cn("flex flex-col justify-between gap-8 overflow-hidden rounded-lg bg-surface p-6 shadow-hairline lg:p-7", className)}>
      <div aria-hidden className="flex min-h-40 items-center justify-center">
        {children}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-tile-sm">{title}</h3>
        <p className="max-w-md text-body text-ink-2">{text}</p>
      </div>
    </li>
  );
}
