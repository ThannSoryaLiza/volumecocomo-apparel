'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { printCategories, type PrintDesign } from '@/lib/print-data'

const PAGE_SIZE = 24

export function PrintGallery({ prints }: { prints: PrintDesign[] }) {
  const [activeCategory, setActiveCategory] = useState('All Prints')
  const [categorySearch, setCategorySearch] = useState('')
  const [printSearch, setPrintSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const print of prints) {
      counts.set(print.category, (counts.get(print.category) ?? 0) + 1)
    }
    return counts
  }, [prints])
  const normalizedCategorySearch = categorySearch.trim().toLowerCase()
  const filteredCategories = printCategories.filter(
    (category) =>
      category === 'All Prints' ||
      category === activeCategory ||
      category.toLowerCase().includes(normalizedCategorySearch),
  )
  const hasCategoryMatches = printCategories.some(
    (category) => category !== 'All Prints' && category.toLowerCase().includes(normalizedCategorySearch),
  )
  const visiblePrints = useMemo(
    () =>
      activeCategory === 'All Prints'
        ? prints
        : prints.filter((print) => print.category === activeCategory),
    [activeCategory, prints],
  )
  const normalizedPrintSearch = printSearch.trim().toLowerCase()
  const filteredPrints = useMemo(
    () =>
      visiblePrints.filter((print) =>
        [
          print.printId,
          print.registerNo,
          print.color,
          print.category,
          print.garmentTypeDescription,
        ].some((value) => value.toLowerCase().includes(normalizedPrintSearch)),
      ),
    [normalizedPrintSearch, visiblePrints],
  )
  const totalPages = Math.max(1, Math.ceil(filteredPrints.length / PAGE_SIZE))
  const pageStart = (currentPage - 1) * PAGE_SIZE
  const pagePrints = filteredPrints.slice(pageStart, pageStart + PAGE_SIZE)
  const firstVisiblePrint = filteredPrints.length === 0 ? 0 : pageStart + 1
  const lastVisiblePrint = Math.min(pageStart + PAGE_SIZE, filteredPrints.length)

  return (
    <section
      id="print-archive"
      className="scroll-mt-20 mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8"
      aria-label="Print archive"
    >
      <div className="flex flex-col gap-6">
        <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground">Browse by category</h2>
              <p className="text-sm text-muted-foreground">
                {printCategories.length - 1} categories · {prints.length} prints
              </p>
            </div>
            <label className="relative mt-3 block sm:mt-0 sm:w-72">
              <span className="sr-only">Search print categories</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={categorySearch}
                onChange={(event) => setCategorySearch(event.target.value)}
                placeholder="Search categories"
                className="h-10 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>

          <div
            className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            role="group"
            aria-label="Filter prints by category"
          >
            {filteredCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category)
                  setCurrentPage(1)
                }}
                aria-pressed={activeCategory === category}
                className={`flex min-w-0 items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  activeCategory === category
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:border-primary/40 hover:text-primary'
                }`}
              >
                <span className="truncate">{category}</span>
                <span
                  className={`shrink-0 rounded-full px-1.5 py-0.5 text-xs ${
                    activeCategory === category ? 'bg-primary-foreground/15' : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {category === 'All Prints' ? prints.length : categoryCounts.get(category) ?? 0}
                </span>
              </button>
            ))}
          </div>
          {normalizedCategorySearch && !hasCategoryMatches && (
            <p className="py-3 text-sm text-muted-foreground">
              No categories match “{categorySearch.trim()}”.
            </p>
          )}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">Print designs</h2>
            <p className="text-sm text-muted-foreground">Search by print number, ID, color, or garment type.</p>
          </div>
          <label className="relative block sm:w-80">
            <span className="sr-only">Search print designs</span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={printSearch}
              onChange={(event) => {
                setPrintSearch(event.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search print designs"
              className="h-10 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
        </div>

        {pagePrints.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pagePrints.map((print) => (
              <Link
                key={print.printId}
                href={`/print/${print.printId}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-border/80 bg-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <Image
                    src={print.image}
                    alt={print.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex min-w-0 items-start justify-between gap-2">
                    <h3 className="truncate font-display text-sm font-semibold text-foreground">
                      PrintNo: {print.printId}
                    </h3>
                    <span
                      title={print.category}
                      className="max-w-[45%] shrink-0 truncate rounded-full bg-secondary px-2 py-1 text-[10px] font-medium text-muted-foreground"
                    >
                      {print.category}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">ID: {print.registerNo}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Color: {print.color}</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    Garment type: {print.garmentTypeDescription}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary">
                    View details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center" role="status">
            <h3 className="font-display text-lg font-semibold text-foreground">No prints found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Try a different search or clear the current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Prints')
                setCategorySearch('')
                setPrintSearch('')
                setCurrentPage(1)
              }}
              className="mt-4 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing {firstVisiblePrint}-{lastVisiblePrint} of {filteredPrints.length} prints
          </p>
          {totalPages > 1 && (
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
          )}
        </div>
      </div>
    </section>
  )
}
