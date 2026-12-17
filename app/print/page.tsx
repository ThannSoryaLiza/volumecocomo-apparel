import type { Metadata } from 'next'
import Image from 'next/image'
import { printDesigns } from '@/lib/print-data'
import { PrintGallery } from '@/components/print-gallery'

export const metadata: Metadata = {
  title: 'Textile & Print Archive',
  description: 'Explore a selection of textile prints and patterns from the VolumeCocomo design archive.',
}

export default function PrintPage() {
  return (
    <>
      <section className="bg-primary/5">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-9 sm:py-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:px-8 lg:py-14">
          <div className="flex flex-col items-start">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent-foreground">
              <span className="mr-3 inline-block h-0.5 w-8 bg-accent align-middle" aria-hidden="true" />
              OUR DESIGN
            </p>
            <h1 className="mt-4 max-w-xl font-display text-4xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-5xl lg:text-6xl">
              Textile &amp; Print Archive
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Explore our exclusive fabric prints and patterns, designed for modern fashion.
            </p>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-muted">
            <Image
              src="/images/facture2.jpg"
              alt="Paisley and botanical textile artwork in warm colors"
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-accent" aria-hidden="true" />
          </div>
        </div>
      </section>

      <PrintGallery prints={printDesigns} />
    </>
  )
}
