'use client'

import { PrintAssetImage } from '@/components/print-asset-image'
import { useRef } from 'react'
import { Expand, X } from 'lucide-react'

type PrintImageViewerProps = {
  src: string
  alt: string
  printId: string
}

export function PrintImageViewer({ src, alt, printId }: PrintImageViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  return (
    <>
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-border bg-white shadow-sm">
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          aria-label={`View full-size image for print ${printId}`}
          className="group relative block size-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          <PrintAssetImage
            src={src}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-contain p-3 sm:p-6"
          />
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-background/95 px-3 py-2 text-xs font-semibold text-foreground shadow-sm transition-colors group-hover:bg-background">
            <Expand className="size-4" aria-hidden="true" />
            View full size
          </span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={`Full-size image for print ${printId}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close()
          }
        }}
        className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none border-0 bg-transparent p-3 text-white open:flex open:items-center open:justify-center backdrop:bg-foreground/90 backdrop:backdrop-blur-sm sm:p-6"
      >
        <div className="relative h-full w-full max-w-7xl">
          <div className="relative size-full">
            <PrintAssetImage src={src} alt={alt} fill sizes="100vw" className="object-contain" />
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close full-size image"
            className="absolute right-2 top-2 flex size-11 items-center justify-center rounded-full bg-background text-foreground shadow-lg transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:right-4 sm:top-4"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          <p className="sr-only">Press Escape or use the close button to return to print details.</p>
        </div>
      </dialog>
    </>
  )
}
