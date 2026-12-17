import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getPrintDesign, printDesigns } from '@/lib/print-data'

type PrintDetailPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return printDesigns.map((print) => ({ slug: print.slug }))
}

export async function generateMetadata({ params }: PrintDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const print = getPrintDesign(slug)
  return print ? { title: print.name, description: print.description } : {}
}

export default async function PrintDetailPage({ params }: PrintDetailPageProps) {
  const { slug } = await params
  const print = getPrintDesign(slug)
  if (!print) notFound()

  const relatedPrints = printDesigns.filter((item) => item.slug !== print.slug).slice(0, 3)

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8">
        <Link
          href="/print"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Print Archive
        </Link>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-white">
            <Image
              src={print.image}
              alt={print.alt}
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start gap-5 lg:py-4">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {print.category}
            </p>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
              {print.name}
            </h1>
            <p className="leading-relaxed text-muted-foreground">{print.description}</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Contact Us About This Print
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {relatedPrints.length > 0 && (
        <section className="bg-secondary">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Explore more prints</h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPrints.map((related) => (
                <Link
                  key={related.slug}
                  href={`/print/${related.slug}`}
                  className="group overflow-hidden rounded-lg border bg-card transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] bg-white">
                    <Image
                      src={related.image}
                      alt={related.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold">{related.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{related.category}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
