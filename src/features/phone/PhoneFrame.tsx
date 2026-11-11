import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type PhoneFrameProps = { label: string; children: ReactNode; dock?: ReactNode; className?: string };

// An iPhone-shaped frame for pictures of the app: status bar, the island, the screen, and an optional bottom bar.
export function PhoneFrame({ label, children, dock, className }: PhoneFrameProps) {
  return (
    <figure aria-label={label} className={cn("relative h-162.5 w-75 flex-none rounded-[48px] border border-white/14 bg-[#050605] p-2.5 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)]", className)}>
      <div aria-hidden className="relative isolate flex h-full flex-col overflow-hidden rounded-[39px] bg-canvas">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_0%,var(--glow),transparent_55%)]" />
        <div className="flex h-11 flex-none items-center justify-between px-6 text-caption font-semibold">
          <span>9:41</span>
          <span className="absolute top-2.5 left-1/2 h-6.5 w-21 -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-4 rounded-[3px] border border-ink/80 p-px"><span className="block h-full w-3/4 rounded-[1px] bg-ink" /></span>
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
        {dock ? <div className="absolute inset-x-0 bottom-0 flex justify-center px-4 pt-6 pb-5">{dock}</div> : null}
      </div>
    </figure>
  );
}
