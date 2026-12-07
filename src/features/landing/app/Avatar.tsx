import { cn } from "@/lib/cn";

// The app's avatar without a photo: initials on grey, or on lime for some names.
export function Avatar({ name, lime, className }: { name: string; lime?: boolean; className?: string }) {
  return (
    <span className={cn("grid size-10 flex-none place-items-center rounded-full text-lead leading-none font-semibold", lime ? "bg-lime text-on-lime" : "bg-glass-2 text-ink", className)}>
      {name.slice(0, 1)}
    </span>
  );
}
