import Image from "next/image";
import { cn } from "@/lib/cn";

// The web app in a browser window, as wide as the middle column allows.
export function BrowserShot() {
  return (
    <figure className="w-full overflow-hidden rounded-lg bg-tile ring-1 ring-line">
      <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-line px-3.5 lg:h-9">
        <span className="size-2.5 rounded-full bg-glass-3" />
        <span className="size-2.5 rounded-full bg-glass-3" />
        <span className="size-2.5 rounded-full bg-glass-3" />
        <span className="mx-auto rounded-full bg-glass-2 px-3 py-0.5 text-caption text-ink-3">app.basquet.trade</span>
      </div>
      <Image src="/screens/web-home.jpg" alt="Home in the Basquet web app: your balance and its chart, your baskets, live trades and trending baskets" width={800} height={461} priority sizes="(min-width: 1024px) 760px, 100vw" className="block h-auto w-full" />
    </figure>
  );
}

// The iPhone app's Home screen in a slim frame; className sets its size and place (it defaults to the size it has beside the facts).
export function PhoneShot({ className }: { className?: string }) {
  return (
    <figure className={cn("w-60 rounded-xl bg-canvas p-1.5 shadow-float ring-1 ring-glass-line lg:w-72", className)}>
      <Image src="/screens/ios-home.jpg" alt="Home in the Basquet iPhone app: your balance and a basket to start with" width={598} height={1300} sizes="288px" className="block h-auto w-full rounded-lg" />
    </figure>
  );
}
