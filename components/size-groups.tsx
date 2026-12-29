import { sizeGroups } from '@/lib/site-data'

/* Styled like a sewn-in garment care label — the site's signature element. */
export function SizeGroups({ compact = false }: { compact?: boolean }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {sizeGroups.map((group) => (
        <li key={group.name} className="relative flex flex-col rounded-xl border-2 border-dashed border-primary/25 bg-card p-1.5 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
          <div className="flex h-full flex-col gap-4 rounded-lg bg-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b pb-4">
              <h3 className="font-display text-2xl font-bold tracking-tight">{group.label}</h3>
              <span className="rounded-sm bg-primary px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-widest text-primary-foreground">
                Size group
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-3 rounded-lg bg-secondary/60 p-3 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">Range</dt>
                <dd className="mt-0.5 font-semibold text-foreground">{group.range}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">Height</dt>
                <dd className="mt-0.5 font-semibold text-foreground">{group.height}</dd>
              </div>
            </dl>
            {!compact && <p className="text-sm leading-relaxed text-muted-foreground">{group.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}
