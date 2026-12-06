// Saturday on the calendar: the stock market shut, Basquet still open.
export function WeekendVisual() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-2.5">
      <div className="flex items-center justify-between rounded-full bg-glass-2 px-4 py-2.5 shadow-hairline">
        <span className="text-small text-ink-2">Nasdaq</span>
        <span className="text-small font-semibold text-ink-3">Closed</span>
      </div>
      <div className="flex items-center justify-between rounded-full bg-glass-2 px-4 py-2.5 shadow-selected">
        <span className="text-small">Basquet</span>
        <span className="flex items-center gap-2 text-small font-semibold text-lime">
          <span className="size-1.5 rounded-full bg-lime" />
          Open
        </span>
      </div>
      <p className="mt-1 text-center text-caption text-ink-3">Saturday, 11:20</p>
    </div>
  );
}
