'use client'

import { useEffect, useRef, useState } from 'react'
import { sizeGroups } from '@/lib/site-data'

/* Styled like a sewn-in garment care label — the site's signature element. */
export function SizeGroups({ compact = false }: { compact?: boolean }) {
  const listRef = useRef<HTMLUListElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = listRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <ul ref={listRef} className="grid gap-5 md:grid-cols-3">
      {sizeGroups.map((group, index) => (
        <li
          key={group.name}
          style={{ transitionDelay: visible ? `${index * 110}ms` : '0ms' }}
          className={`group relative flex flex-col rounded-xl border-2 border-dashed border-primary/25 bg-card p-1.5 shadow-sm transition-[opacity,transform,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:[transition-delay:0ms] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="flex h-full flex-col gap-4 rounded-lg bg-card p-5 transition-colors duration-300 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b pb-4">
              <h3 className="font-display text-2xl font-bold tracking-tight transition-colors duration-300 group-hover:text-primary">
                {group.label}
              </h3>
              <span className="shrink-0 whitespace-nowrap rounded-sm bg-primary px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-widest text-primary-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                Size group
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-3 rounded-lg bg-secondary/60 p-3 text-sm transition-colors duration-300 group-hover:bg-secondary/90">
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
