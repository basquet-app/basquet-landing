import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { GLYPHS } from "./glyphs";
import { Icon } from "./Icon";

// A duotone icon in its tinted round chip, as in the app; tone is the chip's background and ink classes.
export function Glyph({ icon, tone, className }: { icon: IconName; tone: string; className?: string }) {
  const glyph = GLYPHS[icon];
  return (
    <span className={cn("grid size-11 flex-none place-items-center rounded-full", tone, className)}>
      {glyph ? (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {glyph}
        </svg>
      ) : (
        <Icon name={icon} size={20} />
      )}
    </span>
  );
}
