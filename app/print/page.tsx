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
