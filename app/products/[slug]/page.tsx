import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { categories, getCategory } from '@/lib/site-data'
import {
  getFashionProductUrl,
  getGarmentEcommerceId,
  products,
  type ProductItem,
} from '@/lib/product-catalog'
import { getGarmentPrintStyleIds, getMergedCatalog, getMergedProductById } from '@/lib/garment-catalog'
import { printDesigns } from '@/lib/print-data'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { SizeGroups } from '@/components/size-groups'
import { CategoryCard } from '@/components/category-card'
import { CtaBand } from '@/components/cta-band'
import { DesignGallery } from '@/components/design-gallery'

export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  return [
    ...categories.map((category) => ({ slug: category.slug })),
    ...products.map((product) => ({ slug: product.id })),
  ]
}

function getProductDescription(product: ProductItem) {
  return product.description ?? 'Product details are available from our team.'
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = await getMergedProductById(slug)
  if (product) {
    return {
      title: `Garment ${product.id}`,
      description: getProductDescription(product),
    }
  }

  const category = getCategory(slug)
  if (!category) return {}
  return {
    title: `${category.name} Manufacturing`,
    description: `${category.summary} Available in Missy, Petite and Plus sizes.`,
  }
}

function ProductDetailPage({ product }: { product: ProductItem }) {
  const styleCandidates = new Set(getGarmentPrintStyleIds(product))
  const matchingPrint = printDesigns.find((print) =>
    styleCandidates.has(print.printId.trim().toUpperCase()),
  )
  const matchingPrintId = matchingPrint?.printId

  return (
    <div className="min-h-screen bg-secondary/40">
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-12 lg:px-8">
          <Link href="/products" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" /> All products
          </Link>
          <div className="flex flex-col gap-3">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-accent">{product.category} product detail</p>
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {product.name ?? `Style: ${product.style ?? 'N/A'} / ${product.id}`}
            </h1>
            <p className="max-w-2xl leading-relaxed text-primary-foreground/80">{getProductDescription(product)}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1.4fr_0.6fr] lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {product.views.map((view) => (
            <figure key={view.src} className="flex flex-col overflow-hidden rounded-xl border bg-card">
              <div className="relative aspect-[3/4] bg-muted">
                <Image
                  src={view.src}
                  alt={`${product.category} ${product.id} ${view.label.toLowerCase()} view`}
                  fill
                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 45vw, 48vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="px-3 py-2 text-xs font-semibold text-muted-foreground">{view.label}</figcaption>
            </figure>
          ))}
        </div>

        <aside className="flex h-fit flex-col gap-5 rounded-xl border bg-card p-5 sm:p-6">
          <h2 className="font-display text-xl font-bold text-foreground">
            {product.name ?? 'Product information'}
          </h2>
          <div className="flex flex-col gap-0.5 text-sm leading-relaxed text-muted-foreground">
            <p className="break-words">
              Style: {product.style ?? 'N/A'} / {product.id}
            </p>
            <p className="break-words">COLOR: {product.color ?? 'N/A'}</p>
            <p className="mt-1.5 break-words">ID : {product.registerNo ?? 'N/A'}</p>
          </div>
          {product.description && (
            <div className="border-t pt-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Description</p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">{product.description}</p>
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            {matchingPrintId && (
              <Link
                href={`/print/${encodeURIComponent(matchingPrintId)}`}
                className="inline-flex w-fit items-center gap-1.5 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/10"
              >
                View Print <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            )}
            <a
              href={getFashionProductUrl(getGarmentEcommerceId(product))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Shop on e-commerce <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </section>
    </div>
  )
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getMergedProductById(slug)
  if (product) return <ProductDetailPage product={product} />

  const category = getCategory(slug)
  if (!category) notFound()

  const others = categories.filter((c) => c.slug !== category.slug)
  const { categories: mergedCategories } = await getMergedCatalog()
  const productGallery = mergedCategories.find((item) => item.slug === category.slug)
  const registeredPrintIds = [
    ...new Set(
      printDesigns.map((print) => print.printId.trim()),
    ),
  ]

  return (
    <>
      <PageHero
        eyebrow={`Products · ${category.name}`}
        title={`${category.name} manufacturing for Missy, Petite and Plus.`}
        description={category.summary}
        image={category.image}
        imageAlt={`${category.name} sample`}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-5 lg:px-8">
        <div className="flex flex-col gap-6 lg:col-span-3">
          <Link href="/products" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
            <ArrowLeft className="size-4" aria-hidden="true" /> All products
          </Link>
          <SectionHeading eyebrow="Overview" title={category.tagline} />
          {category.description.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
        <aside className="flex flex-col gap-6 lg:col-span-2">
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-muted">
            <Image src={category.image} alt={`${category.name} sample garment`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain" />
          </div>
          <dl className="grid grid-cols-2 gap-4 rounded-lg bg-primary p-6 text-primary-foreground">
            <div>
              <dt className="text-xs uppercase tracking-wider text-primary-foreground/70">Minimum order</dt>
              <dd className="mt-1 font-medium">{category.moq}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-primary-foreground/70">Lead time</dt>
              <dd className="mt-1 font-medium">{category.leadTime}</dd>
            </div>
          </dl>
        </aside>
      </section>

      {productGallery && <DesignGallery categories={[productGallery]} registeredPrintIds={registeredPrintIds} />}

      <section className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Size groups"
          title={`Every ${category.name.toLowerCase()} style, graded three ways.`}
          description="Choose one size group or run all three. We manage separate fit approvals for each so nothing is left to chance."
        />
        <SizeGroups />
      </section>

      <section className="border-t py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 lg:px-8">
          <SectionHeading eyebrow="Explore more" title="Other categories" />
          <div className="grid gap-6 sm:grid-cols-3">
            {others.map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
