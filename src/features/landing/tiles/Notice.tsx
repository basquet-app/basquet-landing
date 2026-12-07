import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

// A small notice floating over a picture, like the app's toasts: a lime check (or any mark), a title and a line under it.
export function Notice({ title, text, mark, className }: { title: string; text: string; mark?: ReactNode; className?: string }) {
  return (
    <div className={cn("play absolute z-10 flex items-center gap-2.5 rounded-full bg-canvas py-2 pr-4 pl-2 shadow-float ring-1 ring-line [--play:pop]", className)}>
      {mark ?? (
        <span className="grid size-7 flex-none place-items-center rounded-full bg-lime text-on-lime">
          <Icon name="check" size={14} strokeWidth={2.5} />
        </span>
      )}
      <span className="flex flex-col whitespace-nowrap">
        <span className="text-small font-semibold">{title}</span>
        <span className="text-caption text-ink-2">{text}</span>
      </span>
    </div>
  );
}
