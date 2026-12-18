'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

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
  const [visibleRange, setVisibleRange] = useState({
    start: 1,
    end: Math.min(category.images.length, 5),
  })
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

    const galleryBounds = gallery.getBoundingClientRect()
    const visibleIndexes: number[] = []

    Array.from(gallery.children).forEach((child, index) => {
      const bounds = child.getBoundingClientRect()
      if (bounds.left < galleryBounds.right && bounds.right > galleryBounds.left) {
        visibleIndexes.push(index)
      }
    })

    if (visibleIndexes.length > 0) {
      setVisibleRange({
        start: visibleIndexes[0] + 1,
        end: visibleIndexes[visibleIndexes.length - 1] + 1,
      })
    }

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

    const dialog = imageDialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }

  return (
    <section className="space-y-4" aria-label={`Design Profile – ${category.title}`}>
      <h2 className="font-display text-xl font-bold">{`Design Profile – ${category.title}`}</h2>
      <div
        ref={galleryRef}
        onScroll={updateScrollState}
        role="region"
        aria-label={`${category.title} designs`}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pt-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {category.images.map((image, index) => (
          <figure
            key={image}
            className="group min-w-0 shrink-0 basis-[calc((100%_-_1rem)/2)] snap-start transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none sm:basis-[calc((100%_-_2rem)/3)] lg:basis-[calc((100%_-_3rem)/4)] xl:basis-[calc((100%_-_4rem)/5)]"
          >
            <div className="relative aspect-[5/6] overflow-hidden rounded-lg border bg-card">
              <button
                type="button"
                onClick={() => openImage(image, index)}
                aria-label={`View ${category.singular.toLowerCase()} ${String(index + 1).padStart(2, '0')} image larger`}
                className="absolute inset-0 size-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Image
                  src={image}
                  alt={`${category.singular} sample ${index + 1} displayed on a mannequin`}
                  fill
                  sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 23vw, (min-width: 640px) 30vw, 48vw"
                  className="object-contain transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </button>
            </div>
            {/* <figcaption className="pt-2 text-center text-sm font-medium">
              {`${category.singular} ${String(index + 1).padStart(2, '0')}`}
            </figcaption> */}
          </figure>
        ))}
      </div>
      {/* <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
        <p aria-live="polite">
          Showing {visibleRange.start}–{visibleRange.end} of {category.images.length} designs
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            aria-label={`Previous ${category.title.toLowerCase()} designs`}
            className="flex size-9 items-center justify-center rounded-full border bg-card text-foreground transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            aria-label={`Next ${category.title.toLowerCase()} designs`}
            className="flex size-9 items-center justify-center rounded-full border bg-card text-foreground transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div> */}
      <dialog
        ref={imageDialogRef}
        aria-label={selectedImage?.label ?? `${category.title} design preview`}
        onClose={() => setSelectedImage(null)}
        onCancel={(event) => {
          event.preventDefault()
          event.currentTarget.close()
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.currentTarget.close()
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close()
          }
        }}
        className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none bg-transparent p-4 open:flex open:items-center open:justify-center backdrop:bg-foreground/80 backdrop:backdrop-blur-sm"
      >
        {selectedImage && (
          <div className="relative flex max-h-[90vh] w-full max-w-6xl flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => imageDialogRef.current?.close()}
              aria-label="Close image preview"
              className="absolute -top-3 right-0 z-10 flex size-10 items-center justify-center rounded-full bg-card text-foreground shadow-lg transition-colors hover:bg-secondary sm:-right-3"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="relative h-[75vh] w-full">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="100vw"
                className="object-contain"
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
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      {categories.map((category) => (
        <GalleryRow key={category.title} category={category} />
      ))}
    </div>
  )
}
