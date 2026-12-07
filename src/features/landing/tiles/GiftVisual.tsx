import { LogoMark } from "@/components/brand/LogoMark";
import { buttonClasses } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/Icon";
import { DetailRows } from "../app/DetailRows";
import { Money } from "../app/Money";
import { Spheres } from "../app/Spheres";
import { UiCard } from "./UiCard";

// Sending a gift and what arrives, as in the app: the send sheet picking who it's for, and the lime gift card on top.
export function GiftVisual() {
  return (
    <div className="relative flex w-full flex-none justify-center sm:h-80 sm:w-[26rem]">
      <UiCard className="absolute top-0 left-0 hidden max-w-60 flex-col gap-3 sm:flex">
        <p className="text-control font-semibold">Send a gift</p>
        <DetailRows
          rows={[
            { label: "To", value: "@leo" },
            { label: "Amount", value: "$25.00" },
          ]}
        />
      </UiCard>
      <article className="play tone-accent flex w-64 sm:absolute sm:right-0 sm:bottom-0 flex-col gap-3 rounded-lg p-4 shadow-float [--play:pop] [--play-from:12%] [--play-to:34%]">
        <div className="flex items-center justify-between gap-3 text-small text-ink-2">
          <span className="flex items-center gap-2 font-medium">
            <LogoMark className="size-5" />A gift for you
          </span>
          <span>From @maya</span>
        </div>
        <div>
          <p className="text-display">
            <Money value={25} />
          </p>
          <div className="mt-1 flex items-center gap-2 text-small font-semibold">
            <Spheres tickers={["SPCX", "TSLA", "MSTR"]} className="size-5 ring-lime" />
            <span>Moonshots</span>
          </div>
        </div>
        <p className="text-small text-ink-2">“Happy birthday!”</p>
        <span className={buttonClasses({ variant: "contrast", size: "sm" })}>
          <Icon name="gift" size={16} />
          Claim gift
        </span>
      </article>
    </div>
  );
}
