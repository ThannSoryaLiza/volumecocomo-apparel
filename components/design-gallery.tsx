'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'

type GalleryCategory = {
  title: string
  singular: string
  images: string[]
}

type DesignGalleryProps = {
  categories: GalleryCategory[]
}

function GalleryRow({ category }: { category: GalleryCategory }) {
  const galleryRef = useRef<HTMLDivElement>(null)
  const imageDialogRef = useRef<HTMLDialogElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(category.images.length > 5)
  const [selectedImage, setSelectedImage] = useState<{
    src: string
    alt: string
    label: string
  } | null>(null)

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

  const scroll = (direction: 'left' | 'right') => {
    const gallery = galleryRef.current
    if (!gallery) return

    gallery.scrollBy({
      left: direction === 'left' ? -gallery.clientWidth : gallery.clientWidth,
      behavior: 'smooth',
    })
  }

  const openImage = (image: string, index: number) => {
    setSelectedImage({
      src: image,
      alt: `${category.singular} sample ${index + 1} displayed on a mannequin`,
      label: `${category.singular} ${String(index + 1).padStart(2, '0')}`,
    })
    imageDialogRef.current?.showModal()
  }

  return (
    <section
      id={`product-${category.title.toLowerCase()}`}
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
            {String(category.images.length).padStart(2, '0')} styles
          </span>
          {category.images.length > 5 && (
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

      <div
        ref={galleryRef}
        onScroll={updateScrollState}
        role="region"
        aria-label={`${category.title} product samples`}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
      >
        {category.images.map((image, index) => {
          const label = `${category.singular} ${String(index + 1).padStart(2, '0')}`

          return (
            <figure
              key={image}
              className="group min-w-0 shrink-0 basis-[calc((100%_-_0.75rem)/2)] snap-start sm:basis-[calc((100%_-_2rem)/3)] lg:basis-[calc((100%_-_4rem)/5)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border bg-transparent transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                <button
                  type="button"
                  onClick={() => openImage(image, index)}
                  aria-label={`View ${label.toLowerCase()} image larger`}
                  className="absolute inset-0 size-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Image
                    src={image}
                    alt={`${category.singular} sample ${index + 1} displayed on a mannequin`}
                    fill
                    sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 23vw, (min-width: 640px) 30vw, 48vw"
                    className="object-contain p-2 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:p-3"
                  />
                  <span className="absolute left-3 top-3 rounded-full border bg-background/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground">
                    Style {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute bottom-3 right-3 flex size-8 translate-y-2 items-center justify-center rounded-full bg-background text-foreground opacity-0 shadow transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
              <figcaption className="px-1 pt-3 font-display text-sm font-semibold text-foreground">
                {label}
              </figcaption>
            </figure>
          )
        })}
      </div>

      <dialog
        ref={imageDialogRef}
        aria-label={selectedImage?.label ?? `${category.title} product sample`}
        onClose={() => setSelectedImage(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close()
          }
        }}
        className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none bg-transparent p-4 open:flex open:items-center open:justify-center backdrop:bg-foreground/85 backdrop:backdrop-blur-sm"
      >
        {selectedImage && (
          <div className="relative flex max-h-[90vh] w-full max-w-6xl flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => imageDialogRef.current?.close()}
              aria-label="Close image preview"
              className="absolute -top-3 right-0 z-10 flex size-10 items-center justify-center rounded-full bg-card text-foreground shadow-lg transition-colors hover:bg-secondary sm:-right-3"
            >
              <X className="size-5" />
            </button>
            <div className="relative h-[75vh] w-full overflow-hidden rounded-2xl bg-secondary">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="100vw"
                className="object-contain mix-blend-multiply"
              />
            </div>
            <p className="text-sm font-medium text-primary-foreground">{selectedImage.label}</p>
          </div>
        )}
      </dialog>
    </section>
  )
}

export function DesignGallery({ categories }: DesignGalleryProps) {
  const styleCount = categories.reduce((count, category) => count + category.images.length, 0)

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
              Explore a selection of silhouettes and details from our women’s wear collections.
            </p>
          </div>
          <p className="text-sm font-medium text-muted-foreground">{styleCount} curated styles</p>
        </div>

        <div className="space-y-16">
          {categories.map((category) => (
            <GalleryRow key={category.title} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
