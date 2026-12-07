import type { ReactNode } from "react";

// The small line above a title: a lime dot and a word or two.
export function Label({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-2 text-small font-medium">
      <span aria-hidden className="size-1.5 rounded-full bg-lime" />
      {children}
    </span>
  );
}
