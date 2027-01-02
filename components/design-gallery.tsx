'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import {
  getFashionProductUrl,
  getGarmentEcommerceId,
  type ProductCatalogCategory,
  type ProductItem,
} from '@/lib/product-catalog'

type DesignGalleryProps = {
  categories: ProductCatalogCategory[]
  registeredPrintIds?: string[]
}

function hasCompleteProductDetails(product: ProductItem) {
  return Boolean(
    product.id.trim() &&
      product.style?.trim() &&
      (product.category === 'Dress' || product.category === 'Pants'
        ? product.views.some((view) => view.src !== '/images/dress-photo-placeholder.svg')
        : product.color?.trim()) &&
      (product.category === 'Dress' ||
        product.category === 'Pants' ||
        product.category === 'Shirt' ||
        product.printIds?.some((printId) => printId.trim())),
  )
}

function ProductCard({
  product,
  category,
  matchingPrintIds,
  onSelect,
}: {
  product: ProductItem
  category: ProductCatalogCategory
  matchingPrintIds: string[]
  onSelect: (product: ProductItem) => void
}) {
  const hasDistinctCutno = product.category === 'Pants'
    ? product.id.trim() && product.style?.trim() && product.id.trim() !== product.style.trim()
    : true
  const displayId = product.category === 'Dress'
    ? product.id.split('-')[0]
    : product.id

  return (
    <figure className="group flex min-w-0 shrink-0 basis-[calc((100%_-_0.75rem)/2)] snap-start flex-col sm:basis-[calc((100%_-_2rem)/3)] lg:basis-[calc((100%_-_4rem)/5)]">
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl border bg-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`View garment ${product.id}${product.name ? ` ${product.name}` : ''} details and all views`}
          className="absolute inset-0 size-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Image
            src={product.frontImage}
            alt={`${category.singular} garment ${product.id}${product.name ? ` - ${product.name}` : ''} front view`}
            fill
            sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 23vw, (min-width: 640px) 30vw, 48vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <span className="absolute left-2.5 top-2.5 rounded-full border bg-background/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground">
            {product.views.length} views
          </span>
          <span className="absolute bottom-3 right-3 flex size-8 translate-y-2 items-center justify-center rounded-full bg-background text-foreground opacity-0 shadow transition-all group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </button>
      </div>
      <figcaption className="flex flex-1 flex-col gap-1 px-1 pt-3">
        {product.name && (
          <p className="line-clamp-2 min-h-[2.75em] font-display text-[10px] font-bold leading-snug text-foreground sm:text-sm">
            {product.name}
          </p>
        )}
        <div className="flex flex-col gap-0.5 text-[8px] font-bold leading-relaxed text-muted-foreground sm:text-[10px]">
          <p className="truncate">
            Style: {product.style ?? 'N/A'}{hasDistinctCutno ? ` / ${displayId}` : ''}
          </p>
          <p className="truncate">COLOR: {product.color ?? 'N/A'}</p>
          <p className="mt-1.5 truncate">ID : {product.registerNo}</p>
        </div>
        {product.category !== 'Pants' && matchingPrintIds.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {matchingPrintIds.map((printId) => (
              <Link
                key={printId}
                href={`/print/${encodeURIComponent(printId)}`}
                className="inline-flex w-fit items-center gap-1 rounded-md border border-primary/20 bg-primary/5 px-2 py-1.5 text-[10px] font-semibold text-primary transition-colors hover:bg-primary/10 sm:text-xs"
              >
                View Print <ArrowUpRight className="size-3" aria-hidden="true" />
              </Link>
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  )
}

function GalleryRow({ category, registeredPrintIds }: { category: ProductCatalogCategory; registeredPrintIds: string[] }) {
  const registeredPrintIdMap = new Map(
    registeredPrintIds.map((printId) => [printId.trim().toUpperCase(), printId.trim()]),
  )
  const visibleProducts = category.products.filter(hasCompleteProductDetails)
  const galleryRef = useRef<HTMLDivElement>(null)
  const imageDialogRef = useRef<HTMLDialogElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(visibleProducts.length > 5)
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
  const [activeViewIndex, setActiveViewIndex] = useState(0)

  const updateScrollState = useCallback(() => {
    const gallery = galleryRef.current
    if (!gallery) return

    setCanScrollLeft(gallery.scrollLeft > 1)
    setCanScrollRight(gallery.scrollLeft + gallery.clientWidth < gallery.scrollWidth - 1)
  }, [])

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return

    updateScrollState()
    const resizeObserver = new ResizeObserver(updateScrollState)
    resizeObserver.observe(gallery)

    return () => resizeObserver.disconnect()
  }, [updateScrollState])

  useEffect(() => {
    if (!selectedProduct) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        setActiveViewIndex((prev) => (prev - 1 + selectedProduct.views.length) % selectedProduct.views.length)
      } else if (event.key === 'ArrowRight') {
        setActiveViewIndex((prev) => (prev + 1) % selectedProduct.views.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProduct])

  useEffect(() => {
    if (!selectedProduct) return

    const previousBodyOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
    }
  }, [selectedProduct])

  useEffect(() => {
    const syncDialogWithPath = () => {
      const productId = window.location.pathname.match(/^\/products\/([^/]+)$/)?.[1]
      const product = productId
        ? category.products.find((item) => item.id === decodeURIComponent(productId))
        : undefined

      if (product) {
        setSelectedProduct(product)
        setActiveViewIndex(0)
        if (!imageDialogRef.current?.open) imageDialogRef.current?.showModal()
      } else if (imageDialogRef.current?.open) {
        imageDialogRef.current.close()
      }
    }

    window.addEventListener('popstate', syncDialogWithPath)
    return () => window.removeEventListener('popstate', syncDialogWithPath)
  }, [category.products])

  const scroll = (direction: 'left' | 'right') => {
    const gallery = galleryRef.current
    if (!gallery) return

    gallery.scrollBy({
      left: direction === 'left' ? -gallery.clientWidth : gallery.clientWidth,
      behavior: 'smooth',
    })
  }

  const openProduct = (product: ProductItem) => {
    setSelectedProduct(product)
    setActiveViewIndex(0)
    const productPath = `/products/${encodeURIComponent(product.id)}`
    if (window.location.pathname !== productPath) window.history.pushState(null, '', productPath)
    imageDialogRef.current?.showModal()
  }

  const activeView = selectedProduct?.views[activeViewIndex] ?? selectedProduct?.views[0]
  const getRegisteredPrintIds = (product: ProductItem) => {
    const candidates = [
      ...(product.printIds ?? []),
      ...(product.printNo ? [product.printNo] : []),
      ...(product.style ? [product.style] : []),
    ]
    const seen = new Set<string>()
    const matched: string[] = []
    for (const candidate of candidates) {
      const key = candidate.trim().toUpperCase()
      const registeredPrintId = registeredPrintIdMap.get(key)
      if (registeredPrintId && !seen.has(registeredPrintId)) {
        seen.add(registeredPrintId)
        matched.push(registeredPrintId)
      }
    }
    return matched
  }

  const showPrevView = () => {
    if (!selectedProduct) return
    setActiveViewIndex((prev) => (prev - 1 + selectedProduct.views.length) % selectedProduct.views.length)
  }

  const showNextView = () => {
    if (!selectedProduct) return
    setActiveViewIndex((prev) => (prev + 1) % selectedProduct.views.length)
  }

  return (
    <section
      id={`product-${category.slug}`}
      aria-label={`${category.title} product samples`}
      className="scroll-mt-24"
    >
      <div className="mb-6 flex items-end justify-between gap-4 border-b pb-4">
        <div className="flex flex-col gap-2">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary/70">
            The collection
          </p>
          <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{category.title}</h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-muted-foreground">
            {String(category.products.length).padStart(2, '0')} styles
          </span>
          {category.products.length > 5 && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                aria-label={`Scroll ${category.title.toLowerCase()} samples left`}
                className="flex size-9 items-center justify-center rounded-full border bg-background text-foreground transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-40"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                aria-label={`Scroll ${category.title.toLowerCase()} samples right`}
                className="flex size-9 items-center justify-center rounded-full border bg-background text-foreground transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-40"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-dashed bg-card/60 px-6 py-10 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-semibold text-foreground">
              No {category.title.toLowerCase()} styles added yet.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              New images will appear here once uploaded. Contact our team to discuss custom{' '}
              {category.title.toLowerCase()} development.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Discuss a style <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div
          ref={galleryRef}
          onScroll={updateScrollState}
          role="region"
          aria-label={`${category.title} product samples`}
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
        >
          {visibleProducts.map((product) => {
            return <ProductCard key={product.id} product={product} category={category} matchingPrintIds={getRegisteredPrintIds(product)} onSelect={openProduct} />
          })}
        </div>
      )}

      <dialog
        ref={imageDialogRef}
        aria-label={selectedProduct ? `Garment ${selectedProduct.id} details` : `${category.title} product sample`}
        onClose={() => {
          const wasOnProductPath = selectedProduct
            ? window.location.pathname === `/products/${encodeURIComponent(selectedProduct.id)}`
            : false
          setSelectedProduct(null)
          setActiveViewIndex(0)
          if (wasOnProductPath) window.history.back()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close()
          }
        }}
        className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none overscroll-contain bg-transparent p-3 sm:p-4 open:flex open:items-center open:justify-center backdrop:bg-foreground/85 backdrop:backdrop-blur-sm"
      >
        {selectedProduct && activeView && (
          <div className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-y-auto overscroll-contain rounded-2xl bg-card text-card-foreground shadow-2xl md:grid md:grid-cols-[1.15fr_0.85fr] md:overflow-hidden">
            <button
              type="button"
              onClick={() => imageDialogRef.current?.close()}
              aria-label="Close garment details"
              className="absolute right-3 top-3 z-20 flex size-9 items-center justify-center rounded-full border bg-background/95 text-foreground shadow transition-colors hover:bg-secondary"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="relative flex shrink-0 items-center justify-center bg-muted md:h-full md:min-h-0">
              <div className="relative aspect-[3/4] max-h-[56dvh] w-full md:aspect-auto md:h-full md:max-h-none">
                <Image
                  src={activeView.src}
                  alt={`Garment ${selectedProduct.id}${selectedProduct.name ? ` - ${selectedProduct.name}` : ''} - ${activeView.label} view`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-contain"
                />
                {selectedProduct.views.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrevView}
                      aria-label="Previous image view"
                      className="absolute left-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border bg-background/90 text-foreground shadow transition-colors hover:bg-background"
                    >
                      <ChevronLeft className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNextView}
                      aria-label="Next image view"
                      className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border bg-background/90 text-foreground shadow transition-colors hover:bg-background"
                    >
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </button>
                  </>
                )}
                <span className="absolute bottom-3 left-3 rounded-full border bg-background/90 px-3 py-1 text-xs font-semibold text-foreground">
                  {activeView.label}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-5 p-6 md:max-h-[92dvh] md:overflow-y-auto">
              <div className="flex flex-col gap-1.5 pr-8">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                  {selectedProduct.category}
                </p>
                <h4 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  {selectedProduct.name ?? 'Garment details'}
                </h4>
                <div className="mt-2 flex flex-col gap-3 rounded-lg bg-secondary/60 p-3 text-sm">
                  <div className="flex flex-col gap-0.5 text-sm leading-relaxed text-muted-foreground">
                    <p className="break-words">
                      Style: {selectedProduct.style ?? 'N/A'} / {selectedProduct.id}
                    </p>
                    <p className="break-words">COLOR: {selectedProduct.color ?? 'N/A'}</p>
                    <p className="mt-1.5 break-words">ID : {selectedProduct.registerNo ?? 'N/A'}</p>
                  </div>
                  {selectedProduct.description && (
                    <div className="border-t pt-2.5">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Description</p>
                      <p className="mt-1 break-words leading-relaxed text-foreground">{selectedProduct.description}</p>
                    </div>
                  )}
                </div>

                {getRegisteredPrintIds(selectedProduct).map((printId) => (
                  <Link
                    key={printId}
                    href={`/print/${encodeURIComponent(printId)}`}
                    className="inline-flex w-fit items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
                  >
                    View Print <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Available views ({selectedProduct.views.length})
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {selectedProduct.views.map((view, index) => {
                    const isActive = index === activeViewIndex

                    return (
                      <button
                        key={view.src}
                        type="button"
                        onClick={() => setActiveViewIndex(index)}
                        aria-pressed={isActive}
                        aria-label={`Show ${view.label} view`}
                        className={`flex flex-col gap-1.5 rounded-lg border p-1 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                          isActive
                            ? 'border-primary ring-2 ring-primary/20'
                            : 'border-border hover:border-primary/40'
                        }`}
                      >
                        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-muted">
                          <Image
                            src={view.src}
                            alt={`${selectedProduct.id} ${view.label} thumbnail`}
                            fill
                            sizes="100px"
                            className="object-cover object-top"
                          />
                        </div>
                        <span className="pb-0.5 text-center text-[10px] font-medium leading-tight text-foreground sm:text-[11px]">
                          {view.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-3 border-t pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {['Missy', 'Petite', 'Plus'].map((size) => (
                    <span
                      key={size}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {size}
                    </span>
                  ))}
                </div>
                <a
                  href={getFashionProductUrl(getGarmentEcommerceId(selectedProduct))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  Shop on e-commerce <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Inquire about ID {getGarmentEcommerceId(selectedProduct)} <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

export function DesignGallery({ categories, registeredPrintIds = [] }: DesignGalleryProps) {
  const visibleCategories = categories
  const styleCount = visibleCategories.reduce(
    (count, category) => count + category.products.filter(hasCompleteProductDetails).length,
    0,
  )

  return (
    <section
      id="product-styles"
      className="bg-secondary/60 py-16 sm:py-20"
      aria-labelledby="product-styles-title"
    >
      <div className="mx-auto max-w-7xl space-y-16 px-5 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-primary">
              A closer look
            </p>
            <h2 id="product-styles-title" className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
              Product samples
            </h2>
            <p className="text-muted-foreground">
              Explore a selection of silhouettes and details from our women’s wear collections. Select any garment to
              view its front, back, and side views.
            </p>
          </div>
          <p className="text-sm font-medium text-muted-foreground">{styleCount} curated styles</p>
        </div>

        <div className="space-y-16">
          {visibleCategories.map((category) => (
            <GalleryRow key={category.slug} category={category} registeredPrintIds={registeredPrintIds} />
          ))}
        </div>
      </div>
    </section>
  )
}

