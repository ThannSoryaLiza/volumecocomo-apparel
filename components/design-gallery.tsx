'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { ProductCatalogCategory, ProductItem } from '@/lib/product-catalog'

type DesignGalleryProps = {
  categories: ProductCatalogCategory[]
  registeredPrintIds?: string[]
}

function hasCompleteProductDetails(product: ProductItem) {
  return Boolean(
    product.id.trim() &&
      product.style?.trim() &&
      product.color?.trim() &&
      product.printIds?.some((printId) => printId.trim()),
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
  const getRegisteredPrintIds = (product: ProductItem) =>
    product.printIds?.flatMap((printId) => {
      const registeredPrintId = registeredPrintIdMap.get(printId.trim().toUpperCase())
      return registeredPrintId ? [registeredPrintId] : []
    }) ?? []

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
            const matchingPrintIds = getRegisteredPrintIds(product)

            return (
              <figure
                key={product.id}
                className="group min-w-0 shrink-0 basis-[calc((100%_-_0.75rem)/2)] snap-start sm:basis-[calc((100%_-_2rem)/3)] lg:basis-[calc((100%_-_4rem)/5)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl border bg-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                  <button
                    type="button"
                    onClick={() => openProduct(product)}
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
                <figcaption className="flex flex-col gap-1 px-1 pt-3">
                  <p className="font-display text-xs font-semibold leading-snug text-foreground sm:text-sm">
                    <span>ID: {product.id}</span>
                    <span className="px-1 text-muted-foreground">/</span>
                    <span className="break-words">{product.style}</span>
                  </p>
                  <span className="text-xs text-muted-foreground">{category.title}</span>
                  <dl className="mt-1 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-2 gap-y-1 border-t pt-2 text-[10px] leading-snug sm:text-xs">
                    <dt className="font-medium text-muted-foreground">Print ID</dt>
                    <dd className="break-words font-semibold text-foreground">{product.registerNo}</dd>
                    <dt className="font-medium text-muted-foreground">Color</dt>
                    <dd className="break-words font-semibold text-foreground">{product.color}</dd>
                  </dl>

                  {matchingPrintIds.map((printId) => (
                    <Link
                      key={printId}
                      href={`/print/${encodeURIComponent(printId)}`}
                      className="mt-2 inline-flex w-fit items-center gap-1 rounded-md border border-primary/20 bg-primary/5 px-2 py-1.5 text-[10px] font-semibold text-primary transition-colors hover:bg-primary/10 sm:text-xs"
                    >
                      View registered print <ArrowUpRight className="size-3" aria-hidden="true" />
                    </Link>
                  ))}
                </figcaption>
              </figure>
            )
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
        className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none bg-transparent p-4 open:flex open:items-center open:justify-center backdrop:bg-foreground/85 backdrop:backdrop-blur-sm"
      >
        {selectedProduct && activeView && (
          <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-card text-card-foreground shadow-2xl md:grid md:grid-cols-[1.15fr_0.85fr]">
            <button
              type="button"
              onClick={() => imageDialogRef.current?.close()}
              aria-label="Close garment details"
              className="absolute right-3 top-3 z-20 flex size-9 items-center justify-center rounded-full border bg-background/95 text-foreground shadow transition-colors hover:bg-secondary"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="relative flex flex-col bg-muted">
              <div className="relative aspect-[3/4] max-h-[55vh] w-full md:max-h-[75vh]">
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

            <div className="flex flex-col gap-5 overflow-y-auto p-6">
              <div className="flex flex-col gap-1.5 pr-8">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                  {selectedProduct.category}
                </p>
                <h4 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  {selectedProduct.name ?? 'Garment details'}
                </h4>
                <dl className="mt-2 grid grid-cols-2 gap-3 rounded-lg bg-secondary/60 p-3 text-sm">
                  <div className="min-w-0 col-span-2">
                    <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">ID Garment / Style ID</dt>
                    <dd className="mt-1 break-words font-semibold text-foreground">
                      {selectedProduct.id} / {selectedProduct.style ?? 'N/A'}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Print ID</dt>
                    <dd className="mt-1 break-words font-semibold text-foreground">{selectedProduct.registerNo ?? 'N/A'}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Color</dt>
                    <dd className="mt-1 break-words font-semibold text-foreground">{selectedProduct.color ?? 'N/A'}</dd>
                  </div>
                  <div className="min-w-0 col-span-2">
                    <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Description</dt>
                    <dd className="mt-1 break-words font-semibold text-foreground">
                      {selectedProduct.description ?? 'Product details are available from our team.'}
                    </dd>
                  </div>
                </dl>

                {getRegisteredPrintIds(selectedProduct).map((printId) => (
                  <Link
                    key={printId}
                    href={`/print/${encodeURIComponent(printId)}`}
                    className="inline-flex w-fit items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
                  >
                    View registered print <ArrowUpRight className="size-4" aria-hidden="true" />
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
                        <span className="pb-0.5 text-center text-[11px] font-medium text-foreground">
                          {view.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-3 border-t pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {['Missy', 'Petit', 'Plus'].map((size) => (
                    <span
                      key={size}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {size}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Inquire about ID {selectedProduct.id} <ArrowUpRight className="size-4" aria-hidden="true" />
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
  const styleCount = categories.reduce(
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
          {categories.map((category) => (
            <GalleryRow key={category.slug} category={category} registeredPrintIds={registeredPrintIds} />
          ))}
        </div>
      </div>
    </section>
  )
}

