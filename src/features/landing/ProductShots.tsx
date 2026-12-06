import Image from "next/image";

// Both ways to use Basquet on the same basket: the web app in a browser window, the iPhone app standing in front of it.
export function ProductShots() {
  return (
    <div className="relative mx-auto w-full max-w-5xl pb-10 sm:pb-14">
      <figure className="overflow-hidden rounded-md bg-surface shadow-float ring-1 ring-glass-line lg:rounded-lg">
        <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-line px-3.5 lg:h-10 lg:px-4">
          <span className="size-2.5 rounded-full bg-glass-3" />
          <span className="size-2.5 rounded-full bg-glass-3" />
          <span className="size-2.5 rounded-full bg-glass-3" />
          <span className="mx-auto rounded-full bg-glass-2 px-3 py-0.5 text-caption text-ink-3">app.basquet.trade</span>
        </div>
        <Image src="/screens/web-basket.jpg" alt="A basket in the Basquet web app: its chart, the stocks inside and the buy panel" width={2400} height={1500} priority sizes="(min-width: 1024px) 1024px, 100vw" className="block h-auto w-full" />
      </figure>
      <figure className="absolute right-3 bottom-0 w-[24%] min-w-24 max-w-60 rounded-lg bg-canvas p-1 shadow-float ring-1 ring-glass-line sm:right-8 lg:rounded-xl lg:p-1.5">
        <Image src="/screens/ios-basket.jpg" alt="The same basket in the Basquet iPhone app" width={598} height={1300} sizes="240px" className="block h-auto w-full rounded-md lg:rounded-lg" />
      </figure>
    </div>
  );
}
