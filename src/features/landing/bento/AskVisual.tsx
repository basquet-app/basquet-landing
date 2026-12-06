// A question and the start of Ask's answer, as chat bubbles.
export function AskVisual() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-2.5">
      <p className="self-end rounded-md rounded-br-xs bg-lime px-3.5 py-2 text-small text-on-lime">What’s inside Moonshots?</p>
      <p className="self-start rounded-md rounded-bl-xs bg-glass-2 px-3.5 py-2 text-small text-ink-2 shadow-hairline">Three stocks: SpaceX at 40%, Tesla at 35% and Strategy at 25%.</p>
    </div>
  );
}
