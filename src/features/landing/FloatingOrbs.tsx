import { Orb } from "@/components/illustrations/Orb";
import { cn } from "@/lib/cn";

type Placement = { tone?: "silver" | "lime"; className: string };

// Glass balls drifting at different speeds around a section's heading; still for people who turn motion off.
export function FloatingOrbs({ orbs, className }: { orbs: Placement[]; className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      {orbs.map((o) => (
        <Orb key={o.className} tone={o.tone} className={cn("absolute motion-safe:animate-float", o.className)} />
      ))}
    </div>
  );
}
