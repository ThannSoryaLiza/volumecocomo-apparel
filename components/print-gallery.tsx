'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import type { PrintDesign } from '@/lib/print-data'

export function PrintGallery({ prints }: { prints: PrintDesign[] }) {
  const [activeCategory, setActiveCategory] = useState('All Prints')
  const printCategories = useMemo(
    () => ['All Prints', ...new Set(prints.map((print) => print.category))],
    [prints],
  )
  const visiblePrints = useMemo(
    () =>
      activeCategory === 'All Prints'
        ? prints
        : prints.filter((print) => print.category === activeCategory),
    [activeCategory, prints],
  )

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8" aria-label="Print archive">
      <div className="flex flex-col gap-7">
        <div className="flex flex-wrap gap-2" aria-label="Filter prints">
          {printCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:border-primary/40 hover:text-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePrints.map((print) => (
            <Link
              key={print.printId}
              href={`/print/${print.printId}`}
              className="group overflow-hidden rounded-lg border border-border/80 bg-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white">
                <Image
                  src={print.image}
                  alt={print.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h2 className="truncate font-display text-sm font-semibold text-foreground">
                    Print: {print.printId}
                  </h2>
                  <p className="mt-1 truncate text-xs text-muted-foreground">Color: {print.color}</p>
                  <p className="truncate text-xs text-muted-foreground">Garment: {print.garment}</p>
                  <p className="truncate text-xs text-muted-foreground">Category: {print.category}</p>
                </div>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">View print {print.printId} details</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
