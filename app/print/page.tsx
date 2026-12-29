import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown } from 'lucide-react'
import { printDesigns } from '@/lib/print-data'
import { getMergedGarmentCountByPrintId } from '@/lib/garment-catalog'
import { PrintGallery } from '@/components/print-gallery'

export const metadata: Metadata = {
  title: 'Textile & Print Archive',
  description: 'Explore a selection of textile prints and patterns from the VolumeCocomo design archive.',
}

export const dynamic = 'force-dynamic'

export default async function PrintPage() {
  const garmentCountsByPrintId = await getMergedGarmentCountByPrintId()
  const orderedPrints = [...printDesigns].sort((a, b) => {
    const countA = garmentCountsByPrintId[a.printId.trim().toUpperCase()] ?? 0
    const countB = garmentCountsByPrintId[b.printId.trim().toUpperCase()] ?? 0
    const hasA = countA > 0 ? 1 : 0
    const hasB = countB > 0 ? 1 : 0
    if (hasA !== hasB) return hasB - hasA
    if (countA !== countB) return countB - countA
    return 0
  })

  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-primary bg-cover bg-center text-primary-foreground"
        style={{ backgroundImage: "url('/images/facture2.jpg')" }}
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/45" aria-hidden="true" />
        <div className="mx-auto flex min-h-[55vh] max-w-7xl flex-col justify-center gap-5 px-5 py-20 lg:px-8">
          <div className="flex max-w-2xl flex-col items-start gap-5">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-white">
              Textile &amp; Print Archive
            </p>
            <h1 className="max-w-xl font-display text-4xl font-bold leading-tight tracking-tight text-white text-balance md:text-5xl">
              Prints with a point of view.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-primary-foreground/90 text-pretty">
              Explore original prints and patterns from our design archive, created to bring color and character to women’s wear collections.
              Find inspiration for your next seasonal program.
            </p>
            <Link
              href="#print-archive"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Browse prints <ArrowDown className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="stitch-border" aria-hidden="true" />
      </section>

      <PrintGallery prints={orderedPrints} />
    </>
  )
}
