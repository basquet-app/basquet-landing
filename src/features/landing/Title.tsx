import { cn } from "@/lib/cn";

// A section title on two lines: the first in white, the second in grey.
export function Title({ title, fade, className }: { title: string; fade: string; className?: string }) {
  return (
    <h2 className={cn("text-x-head text-balance", className)}>
      {title}
      <br />
      <span className="text-ink-2">{fade}</span>
    </h2>
  );
}
