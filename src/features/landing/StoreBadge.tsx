import { cn } from "@/lib/cn";

const STORES = {
  ios: { small: "Download on the", big: "App Store" },
  android: { small: "Get it on", big: "Google Play" },
};

// The apps aren't in the stores yet, so the badges say "Soon" and don't link anywhere.
export function StoreBadge({ store, className }: { store: keyof typeof STORES; className?: string }) {
  const s = STORES[store];
  return (
    <span aria-label={`${s.big}, coming soon`} className={cn("inline-flex h-14 items-center gap-3 rounded-sm bg-on-lime py-0 pr-4 pl-5 text-lime", className)}>
      <span className="flex flex-col">
        <span className="text-micro font-medium opacity-80">{s.small}</span>
        <span className="text-section">{s.big}</span>
      </span>
      <span className="rounded-full bg-lime px-2 py-0.5 text-micro font-bold text-on-lime">Soon</span>
    </span>
  );
}
