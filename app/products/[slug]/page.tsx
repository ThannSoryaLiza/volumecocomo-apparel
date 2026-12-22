import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { categories, getCategory, productGalleryCategories } from '@/lib/site-data'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { SizeGroups } from '@/components/size-groups'
import { CategoryCard } from '@/components/category-card'
import { CtaBand } from '@/components/cta-band'
import { DesignGallery } from '@/components/design-gallery'

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) return {}
  return {
    title: `${category.name} Manufacturing`,
    description: `${category.summary} Available in Missy, Petit and Plus sizes.`,
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) notFound()

  const others = categories.filter((c) => c.slug !== category.slug)
  const productGallery = productGalleryCategories.find(
    (galleryCategory) => galleryCategory.title.toLowerCase() === category.slug,
  )

  return (
    <>
      <PageHero
        eyebrow={`Products · ${category.name}`}
        title={`${category.name} manufacturing for Missy, Petit and Plus.`}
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

      {productGallery && <DesignGallery categories={[productGallery]} />}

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
