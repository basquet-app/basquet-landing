// The app's money: whole dollars in ink, cents muted.
export function Money({ value }: { value: number }) {
  const [whole, cents] = value.toFixed(2).split(".");
  return (
    <span className="tabular-nums">
      ${Number(whole).toLocaleString("en-US")}
      <span className="text-ink-2">.{cents}</span>
    </span>
  );
}
