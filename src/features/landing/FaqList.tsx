"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { FAQ } from "@/constants/landing";
import { cn } from "@/lib/cn";

// One answer open at a time, as a plain list with hairlines. The answer grows from nothing to its own height while it fades
// and settles into place, and the plus turns into a cross; people who turn motion off get the change without the movement.
export function FaqList() {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="flex flex-col border-t border-line">
      {FAQ.map((f, i) => {
        const expanded = open === i;
        return (
          <div key={f.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(expanded ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 rounded-sm py-4 text-left text-body font-medium focus-ring"
              >
                {f.q}
                <span className={cn("flex-none text-ink-2 transition-[rotate,color] duration-300 ease-snappy motion-reduce:transition-none", expanded && "rotate-45 text-ink")}>
                  <Icon name="plus" size={16} />
                </span>
              </button>
            </h3>
            <div id={`${id}-${i}`} role="region" className={cn("grid transition-[grid-template-rows] duration-400 ease-snappy motion-reduce:transition-none", expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p className={cn("pr-8 pb-4 text-body text-ink-2 transition-[opacity,translate] duration-300 motion-reduce:transition-none", expanded ? "translate-y-0 opacity-100 delay-100" : "-translate-y-1.5 opacity-0")}>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
