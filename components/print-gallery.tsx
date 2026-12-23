'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { printCategories, type PrintDesign } from '@/lib/print-data'

const PAGE_SIZE = 24

export function PrintGallery({ prints }: { prints: PrintDesign[] }) {
  const [activeCategory, setActiveCategory] = useState('All Prints')
  const [currentPage, setCurrentPage] = useState(1)
  const visiblePrints = useMemo(
    () =>
      activeCategory === 'All Prints'
        ? prints
        : prints.filter((print) => print.category === activeCategory),
    [activeCategory, prints],
  )
  const totalPages = Math.max(1, Math.ceil(visiblePrints.length / PAGE_SIZE))
  const pageStart = (currentPage - 1) * PAGE_SIZE
  const pagePrints = visiblePrints.slice(pageStart, pageStart + PAGE_SIZE)
  const firstVisiblePrint = visiblePrints.length === 0 ? 0 : pageStart + 1
  const lastVisiblePrint = Math.min(pageStart + PAGE_SIZE, visiblePrints.length)

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8" aria-label="Print archive">
      <div className="flex flex-col gap-7">
        <div className="flex flex-wrap gap-2" aria-label="Filter prints">
          {printCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category)
                setCurrentPage(1)
              }}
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
          {pagePrints.map((print) => (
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
                    PrintNo: {print.printId}
                  </h2>
                  <p className="mt-1 truncate text-xs text-muted-foreground">ID: {print.registerNo}</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">Color: {print.color}</p>
                  <p className="truncate text-xs text-muted-foreground">Category: {print.category}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    Garment type: {print.garmentTypeDescription}
                  </p>
                </div>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">View print {print.printId} details</span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing {firstVisiblePrint}-{lastVisiblePrint} of {visiblePrints.length} prints
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-muted-foreground" aria-current="page">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
              disabled={currentPage === totalPages}
              className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
