export function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: { title: string; content: React.ReactNode }[];
  defaultOpen?: number;
}) {
  return (
    <div className="divide-y divide-greige border-y border-greige">
      {items.map((it, i) => (
        <details key={it.title} open={i === defaultOpen}>
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 font-display text-xl font-semibold text-teal">
            {it.title}
            <span aria-hidden="true" className="relative block h-4 w-4 shrink-0">
              <span className="absolute left-0 top-1/2 h-0.5 w-4 bg-teal" />
              <span className="plus-v absolute left-1/2 top-0 h-4 w-0.5 bg-teal transition-opacity" />
            </span>
          </summary>
          <div className="pb-5 pr-6 leading-relaxed text-ink-soft">{it.content}</div>
        </details>
      ))}
    </div>
  );
}
