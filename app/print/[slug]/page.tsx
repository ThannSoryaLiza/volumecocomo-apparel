import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { printDesigns } from '@/lib/print-data'
import { getPrintDesigns } from '@/lib/print-api'

export const dynamic = 'force-dynamic'
export const dynamicParams = true

type PrintDetailPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return printDesigns.map((print) => ({ slug: print.printId }))
}

export async function generateMetadata({ params }: PrintDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const printDesigns = await getPrintDesigns()
  const print = printDesigns.find((item) => item.printId === slug)
  return print
    ? {
        title: `Print ${print.printId}`,
        description: `Color: ${print.color}. Garment: ${print.garment}. Category: ${print.category}.`,
      }
    : {}
}

export default async function PrintDetailPage({ params }: PrintDetailPageProps) {
  const { slug } = await params
  const printDesigns = await getPrintDesigns()
  const print = printDesigns.find((item) => item.printId === slug)
  if (!print) notFound()

  const relatedPrints = printDesigns.filter((item) => item.printId !== print.printId).slice(0, 5)

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-8 sm:py-12 lg:px-8">
        <Link
          href="/print"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Print Archive
        </Link>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(360px,0.75fr)] lg:gap-10">
          <div>
            <div className="relative h-[72vh] min-h-[360px] max-h-[850px] overflow-hidden rounded-xl border border-border bg-white p-3 shadow-sm sm:p-5">
              <Image
                src={print.image}
                alt={print.alt}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-contain p-3 sm:p-5"
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Print Design</p>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
              Print: {print.printId}
            </h1>

            <dl className="mt-7 border-y border-border">
              {[
                ['Color', print.color],
                ['Garment', print.garment],
                ['Category', print.category],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-sm font-semibold">{value}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Contact Us About This Print
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {relatedPrints.length > 0 && (
            <div className="lg:col-start-1">
              <h2 className="mb-3 font-display text-sm font-semibold">More prints</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {relatedPrints.map((related) => (
                  <Link
                    key={related.printId}
                    href={`/print/${related.printId}`}
                    className="group overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="relative aspect-square bg-white">
                      <Image
                        src={related.image}
                        alt={related.alt}
                        fill
                        sizes="(min-width: 1024px) 17vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="truncate px-2.5 py-2 text-xs font-medium">{related.printId}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
