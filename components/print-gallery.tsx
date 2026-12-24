'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Search } from 'lucide-react'
import { printCategories, type PrintDesign } from '@/lib/print-data'

const PAGE_SIZE = 100

export function PrintGallery({
  prints,
  garmentCountsByPrintId = {},
}: {
  prints: PrintDesign[]
  garmentCountsByPrintId?: Record<string, number>
}) {
  const [activeCategory, setActiveCategory] = useState('All Prints')
  const [categorySearch, setCategorySearch] = useState('')
  const [isCategoryListOpen, setIsCategoryListOpen] = useState(false)
  const [printSearch, setPrintSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [showScrollTop, setShowScrollTop] = useState(false)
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
  const paginationItems = useMemo(() => {
    const items: (number | 'start-ellipsis' | 'end-ellipsis')[] = []

    if (totalPages <= 7) {
      for (let page = 1; page <= totalPages; page += 1) {
        items.push(page)
      }
    } else if (currentPage <= 4) {
      items.push(1, 2, 3, 4, 'end-ellipsis', totalPages)
    } else if (currentPage >= totalPages - 3) {
      items.push(1, 'start-ellipsis', totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
    } else {
      items.push(
        1,
        'start-ellipsis',
        currentPage - 1,
        currentPage,
        currentPage + 1,
        currentPage + 2,
        'end-ellipsis',
        totalPages,
      )
    }

    return items
  }, [currentPage, totalPages])

  useEffect(() => {
    const updateScrollTopVisibility = () => setShowScrollTop(window.scrollY > 320)

    updateScrollTopVisibility()
    window.addEventListener('scroll', updateScrollTopVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollTopVisibility)
  }, [])

  return (
    <>
      <section
        id="print-archive"
        className="scroll-mt-20 mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8"
        aria-label="Print archive"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
              <div className="mb-4 flex flex-col gap-1">
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">Browse by category</h2>
                  <p className="text-sm text-muted-foreground">
                    {printCategories.length - 1} categories · {prints.length} prints
                  </p>
                </div>
                <label className="relative mt-3 block">
                  <span className="sr-only">Search print categories</span>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={categorySearch}
                    onChange={(event) => {
                      setCategorySearch(event.target.value)
                      setIsCategoryListOpen(true)
                    }}
                    placeholder="Search categories"
                    className="h-10 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => setIsCategoryListOpen((open) => !open)}
                  aria-expanded={isCategoryListOpen}
                  aria-controls="print-category-options"
                  className="mt-3 flex w-full items-center justify-between rounded-md border border-border bg-background px-3 py-2 text-sm font-medium text-foreground lg:hidden"
                >
                  <span>{isCategoryListOpen ? 'Hide categories' : 'Browse categories'}</span>
                  <ChevronDown
                    className={`size-4 transition-transform ${isCategoryListOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div
                id="print-category-options"
                className={`${isCategoryListOpen ? 'grid' : 'hidden'} grid-cols-1 gap-2 lg:grid`}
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
                      setIsCategoryListOpen(false)
                    }}
                    aria-pressed={activeCategory === category}
                    className={`flex min-w-0 items-center justify-between gap-1 rounded-md border px-2 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                      activeCategory === category
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-foreground hover:border-primary/40 hover:text-primary'
                    }`}
                  >
                    <span className="min-w-0 break-words">{category}</span>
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
          </aside>

          <div className="flex min-w-0 flex-col gap-6">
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:justify-items-center">
            {pagePrints.map((print) => {
              const linkedGarmentCount = garmentCountsByPrintId[print.printId.trim().toUpperCase()] ?? 0

              return (
              <Link
                key={print.printId}
                href={`/print/${print.printId}`}
                className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-border/80 bg-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:max-w-[260px]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <Image
                    src={print.image}
                    alt={print.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {linkedGarmentCount > 0 && (
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold text-primary-foreground shadow-sm">
                      {linkedGarmentCount} {linkedGarmentCount === 1 ? 'garment' : 'garments'}
                    </span>
                  )}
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
              )
            })}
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

        {totalPages > 1 && (
          <nav className="flex justify-center" aria-label="Print result pages">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-card text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              {paginationItems.map((item) =>
                typeof item === 'number' ? (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCurrentPage(item)}
                    aria-current={currentPage === item ? 'page' : undefined}
                    aria-label={`Page ${item}`}
                    className={`min-w-10 rounded-md border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      currentPage === item
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-foreground hover:border-primary/40 hover:text-primary'
                    } ${
                      item === 1 || item === currentPage || item === totalPages ? '' : 'hidden md:inline-flex'
                    }`}
                  >
                    {item}
                  </button>
                ) : (
                  <span key={item} className="hidden px-1 text-sm text-muted-foreground md:inline" aria-hidden="true">
                    …
                  </span>
                ),
              )}
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-card text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </nav>
        )}
        </div>
        </div>
      </section>
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 inline-flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ChevronUp className="size-5" aria-hidden="true" />
        </button>
      )}
    </>
  )
}
