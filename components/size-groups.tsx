import { sizeGroups } from '@/lib/site-data'

/* Styled like a sewn-in garment care label — the site's signature element. */
export function SizeGroups({ compact = false }: { compact?: boolean }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {sizeGroups.map((group) => (
        <li key={group.name} className="relative flex flex-col rounded-lg border-2 border-dashed border-primary/25 bg-card p-1.5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
          <div className="flex h-full flex-col gap-4 rounded-md bg-card p-6">
            <div className="flex items-baseline justify-between gap-3 border-b pb-4">
              <h3 className="font-display text-2xl font-bold tracking-tight">{group.label}</h3>
            </div>
            <span className="rounded-sm bg-primary px-2 py-1 font-display text-[11px] font-semibold uppercase tracking-widest text-primary-foreground text-center">
                Size group
              </span>
            <dl className="grid grid-cols-1 gap-4 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Range</dt>
                <dd className="mt-1 font-medium">{group.range}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Height</dt>
                <dd className="mt-1 font-medium">{group.height}</dd>
              </div>
            </dl>
            {!compact && <p className="text-sm leading-relaxed text-muted-foreground">{group.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}
