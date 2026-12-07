// The app's label and value rows in an inset list, like Network fee and Total.
export function DetailRows({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="flex w-full flex-col rounded-md bg-glass-2 px-4 py-1 text-left shadow-hairline">
      {rows.map((r) => (
        <div key={r.label} className="flex justify-between gap-3 border-line py-2.75 text-control not-first:border-t">
          <dt className="text-ink-2">{r.label}</dt>
          <dd className="font-semibold tabular-nums">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
