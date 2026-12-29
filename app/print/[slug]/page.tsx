import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { getPrintDesign, getPrintDetailHref, printDesigns } from '@/lib/print-data'
import { getMatchingGarmentsForPrint } from '@/lib/garment-catalog'
import { getFashionProductUrl, getGarmentEcommerceId } from '@/lib/product-catalog'
import { PrintImageViewer } from '@/components/print-image-viewer'
import { PrintAssetImage } from '@/components/print-asset-image'

export const dynamic = 'force-dynamic'

type PrintDetailPageProps = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ color?: string | string[] }>
}

export async function generateMetadata({ params, searchParams }: PrintDetailPageProps): Promise<Metadata> {
  const [{ slug }, { color }] = await Promise.all([params, searchParams])
  const print = getPrintDesign(slug, Array.isArray(color) ? color[0] : color)
  return print
    ? {
        title: `Print ${print.printId}`,
        description: `ID: ${print.registerNo}. Color: ${print.color}. Category: ${print.category}. Garment type: ${print.garmentTypeDescription}.`,
      }
    : {}
}

export default async function PrintDetailPage({ params, searchParams }: PrintDetailPageProps) {
  const [{ slug }, { color }] = await Promise.all([params, searchParams])
  const print = getPrintDesign(slug, Array.isArray(color) ? color[0] : color)
  if (!print) notFound()

  const matchingGarments = await getMatchingGarmentsForPrint(print.printId)

  const relatedPrints = printDesigns
    .filter((item) => item.printId !== print.printId && item.image !== '/placeholder.jpg')
    .sort((a, b) => Number(b.category === print.category) - Number(a.category === print.category))
    .slice(0, 5)
  const hasRelatedInCategory = relatedPrints.some((item) => item.category === print.category)

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-8 sm:py-12 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            <li>
              <Link
                href="/print"
                className="inline-flex items-center gap-2 font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Print archive
              </Link>
            </li>
            <li aria-hidden="true" className="text-muted-foreground">/</li>
            <li aria-current="page" className="font-medium text-foreground">
              Print {print.printId}
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(360px,0.8fr)] lg:gap-10">
          <div className="space-y-3">
            <div className="relative h-[55vh] min-h-[340px] max-h-[760px] sm:h-[65vh]">
              <PrintImageViewer src={print.image} alt={print.alt} printId={print.printId} />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Print details</p>
              <span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-foreground">
                {print.category}
              </span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
              PrintNo: {print.printId}
            </h1>

            <dl className="mt-6 grid gap-2 border-y border-border py-3">
              {[
                ['ID', print.registerNo],
                ['Color', print.color],
                ['Garment type', print.garmentTypeDescription],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] items-start gap-3 rounded-lg px-3 py-3 odd:bg-secondary/50">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="break-words text-right text-sm font-semibold text-foreground">{value}</dd>
                </div>
              ))}
              {matchingGarments.length > 0 && (
                <div className="grid grid-cols-[7rem_minmax(0,1fr)] items-start gap-3 rounded-lg px-3 py-3 odd:bg-secondary/50">
                  <dt className="text-sm text-muted-foreground">
                    {matchingGarments.length === 1 ? 'Garment ID' : 'Garment IDs'}
                  </dt>
                  <dd className="flex flex-wrap justify-end gap-1.5">
                    {matchingGarments.map((garment) => (
                      <a
                        key={garment.id}
                        href={`#garment-${garment.id}`}
                        className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        {garment.id}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>

            <Link
              href="/contact"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
            >
              Ask about this print
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {matchingGarments.length > 0 && (
            <div className="lg:col-start-1">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Garments using Print {print.printId}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    All garments associated with this Print ID.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-foreground">
                  {matchingGarments.length} {matchingGarments.length === 1 ? 'garment' : 'garments'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {matchingGarments.map((garment) => {
                  const displayId = getGarmentEcommerceId(garment)
                  return (
                    <a
                      key={garment.id}
                      id={`garment-${garment.id}`}
                      href={getFashionProductUrl(displayId)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${garment.name ?? garment.category} ${displayId} on the VolumeCocomo Fashion shop (opens in a new tab)`}
                      className="group overflow-hidden rounded-xl border border-border bg-card transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="relative aspect-[3/4] bg-muted">
                        <Image
                          src={garment.frontImage}
                          alt={`Garment ${displayId} - ${garment.name ?? garment.category} front view`}
                          fill
                          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 48vw"
                          className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="px-3 py-2.5">
                        <p className="truncate text-xs font-semibold text-foreground">
                          Garment ID: {displayId}
                        </p>
                        {garment.style && (
                          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                            Style: {garment.style}
                          </p>
                        )}
                        <p className="mt-1 truncate text-xs text-muted-foreground">
                          {garment.name ? garment.name : garment.category} · {garment.category}
                        </p>
                        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                          Shop this garment <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          )}

          {relatedPrints.length > 0 && (
            <div className="lg:col-start-1">
              <div className="mb-4">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {hasRelatedInCategory ? `More in ${print.category}` : 'Explore more prints'}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">Select a design to view its details.</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {relatedPrints.map((related) => (
                  <Link
                    key={`${related.printId}-${related.color}`}
                    href={getPrintDetailHref(related)}
                    className="group overflow-hidden rounded-xl border border-border bg-card transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="relative aspect-square bg-white">
                      <PrintAssetImage
                        src={related.image}
                        alt={related.alt}
                        fill
                        sizes="(min-width: 1024px) 17vw, 33vw"
                        className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-3 py-2.5">
                      <p className="truncate text-xs font-semibold text-foreground">PrintNo: {related.printId}</p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">{related.color}</p>
                    </div>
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
