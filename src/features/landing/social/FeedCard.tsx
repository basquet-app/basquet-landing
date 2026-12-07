import { buttonClasses } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/Icon";
import { FEED, POST_ACTIONS } from "@/constants/social";
import { cn } from "@/lib/cn";
import { Avatar } from "../app/Avatar";
import { Delta } from "../app/Delta";
import { Spheres } from "../app/Spheres";
import { STAGGER } from "../tiles/stagger";
import { UiCard } from "../tiles/UiCard";

// Posts as the app's feed draws them: who (with a badge for what they did), "Bought · @handle · 2h", Follow and ⋯, their
// note, the basket inset with its return, then reactions. Each post pops in as it scrolls into view.
export function FeedCard() {
  return (
    <UiCard className="max-w-110 py-1">
      {FEED.map((p, i) => {
        const a = POST_ACTIONS[p.action];
        return (
          <article key={p.handle} className={cn("play flex flex-col gap-3.5 py-4 [--play:pop] not-first:border-t not-first:border-line", STAGGER[i * 3])}>
            <header className="flex items-center gap-3">
              <span className="relative flex-none">
                <Avatar name={p.name} lime={p.lime} />
                <span className={cn("absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full border-2 border-canvas text-on-lime", a.badge)}>
                  <Icon name={a.icon} size={10} strokeWidth={3} />
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{p.name}</p>
                <p className="truncate text-small text-ink-3">
                  <span className={cn("font-semibold", a.ink)}>{p.action}</span> · @{p.handle} · {p.time}
                </p>
              </div>
              <span className={buttonClasses({ size: "sm" })}>Follow</span>
              <span className={buttonClasses({ variant: "tertiary", size: "sm", iconOnly: true })}>
                <Icon name="more" size={16} />
              </span>
            </header>
            {p.body ? <p className="text-lead">{p.body}</p> : null}
            <div className="flex items-center gap-3 rounded-md bg-glass-2 p-3">
              <Spheres tickers={p.tickers} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-control font-semibold">{p.basket}</span>
                <Delta value={p.ret} period="1Y" />
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {p.reactions.map((r) => (
                <span key={r.emoji} className={cn("inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-small font-semibold tabular-nums", r.mine ? "bg-lime text-on-lime" : "bg-glass text-ink-2")}>
                  <span>{r.emoji}</span>
                  {r.count}
                </span>
              ))}
              <span className="grid h-8 w-10 place-items-center rounded-full bg-glass-2 text-ink-2 shadow-hairline">
                <Icon name="smile-plus" size={18} />
              </span>
            </div>
          </article>
        );
      })}
    </UiCard>
  );
}
