import { cn } from "@/lib/cn";

// The app's block segmented control, drawn with one option picked.
export function Segmented({ options, picked, tone = "lime" }: { options: string[]; picked: string; tone?: "lime" | "down" }) {
  return (
    <div className="flex gap-1 rounded-full bg-glass-2 p-1 shadow-hairline">
      {options.map((o) => (
        <span key={o} className={cn("grid h-9 flex-1 place-items-center rounded-full px-3 text-small", o === picked ? cn("font-semibold", tone === "down" ? "bg-down text-on-down" : "bg-lime text-on-lime") : "font-medium text-ink-2")}>
          {o}
        </span>
      ))}
    </div>
  );
}
