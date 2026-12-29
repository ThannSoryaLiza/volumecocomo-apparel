import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { categories, sizeGroups } from '@/lib/site-data'
import { featuredHeroProducts } from '@/lib/product-catalog'
import { printDesigns } from '@/lib/print-data'
import { SectionHeading } from '@/components/page-hero'
import { SizeGroups } from '@/components/size-groups'
import { CtaBand } from '@/components/cta-band'
import { DesignGallery } from '@/components/design-gallery'
import { getGarmentPrintStyleIds, getMergedCatalog } from '@/lib/garment-catalog'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Women’s tops, dresses, shirts and skirts manufactured in Cambodia, each available in Missy, Petite and Plus size groups.',
}

export const dynamic = 'force-dynamic'

export default async function ProductsPage() {
  const { categories: galleryCategories, products: allProducts, dbLoadError } = await getMergedCatalog()
  const sampleCount = allProducts.filter(
    (product) => product.style && product.color && product.registerNo && product.printIds?.length,
  ).length
  const catalogPrintIds = new Set(
    allProducts.flatMap((product) => getGarmentPrintStyleIds(product)),
  )
  const registeredPrintIds = [
    ...new Set(
      printDesigns
        .map((print) => print.printId.trim())
        .filter((printId) => catalogPrintIds.has(printId.toUpperCase())),
    ),
  ]

  return (
    <div className="bg-secondary/40">
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <div className="pointer-events-none absolute -right-36 -top-40 size-[30rem] rounded-full border border-primary-foreground/10" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 -top-24 size-[22rem] rounded-full border border-primary-foreground/10" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8 lg:py-24">
          <div className="relative z-10 flex flex-col items-start gap-6">
            <p className="rise font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              VolumeCocomo · Women’s collection
            </p>
            <h1 className="rise max-w-2xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance md:text-6xl [animation-delay:100ms]">
              A better fit for
              <span className="block text-accent">every collection.</span>
            </h1>
            <p className="rise max-w-xl text-lg leading-relaxed text-primary-foreground/80 text-pretty [animation-delay:200ms]">
              Discover tops, shirts, dresses and skirts for Missy, Petite and Plus developed with considered design,
              dependable construction and fit expertise from sample through production.
            </p>

            <div className="rise flex flex-wrap gap-2 [animation-delay:300ms]">
              {sizeGroups.map((group) => (
                <span key={group.name} className="rounded-full border border-primary-foreground/25 px-4 py-2 text-sm font-medium">
                  {group.label}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="#product-styles"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                Explore the collection <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-md border border-primary-foreground/30 px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Discuss a style
              </Link>
            </div>

            <div className="mt-3 grid w-full max-w-lg grid-cols-3 border-t border-primary-foreground/15 pt-5">
              {[
                { value: String(categories.length).padStart(2, '0'), label: 'Core categories' },
                { value: String(sizeGroups.length).padStart(2, '0'), label: 'Dedicated fits' },
                { value: String(sampleCount).padStart(2, '0'), label: 'Sample looks' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-display text-2xl font-bold">{stat.value}</span>
                  <span className="text-xs text-primary-foreground/65">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            role="group"
            aria-label="Featured product images"
            className="grid aspect-[0.98/1] grid-cols-12 grid-rows-12 gap-3 sm:gap-4"
          >
            {featuredHeroProducts.map((product, index) => (
              <figure
                key={product.id}
                className={`relative overflow-hidden rounded-2xl border border-primary-foreground/20 bg-muted shadow-lg ${
                  index === 0
                    ? 'col-span-7 col-start-1 row-span-8 row-start-1'
                    : index === 1
                      ? 'col-span-5 col-start-8 row-span-6 row-start-1'
                      : index === 2
                        ? 'col-span-5 col-start-8 row-span-6 row-start-7'
                        : 'col-span-7 col-start-1 row-span-4 row-start-9'
                }`}
              >
                <Image
                  src={product.frontImage}
                  alt={`${product.category} garment ${product.id} front view`}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 25vw, 45vw"
                  className="object-cover object-top"
                />
              </figure>
            ))}
          </div>
        </div>
        <div className="stitch-border" aria-hidden="true" />
      </section>

      {dbLoadError && (
        <p role="alert" className="mx-auto max-w-7xl px-5 pt-8 text-sm text-destructive lg:px-8">
          Garment data could not connect to DevDB. Check the SQL Server or VPN connection, then refresh this page.
        </p>
      )}
      <DesignGallery categories={galleryCategories} registeredPrintIds={registeredPrintIds} />

      <section className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading
            eyebrow="Size groups"
            title="Available across all four categories."
            description="We grade each style on dedicated fit blocks with live fit sessions, so proportions, not just measurements, are correct for every customer."
            align="center"
          />
          <SizeGroups />
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
