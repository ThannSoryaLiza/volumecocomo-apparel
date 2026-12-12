import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { categories, getCategory } from '@/lib/site-data'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { SizeGroups } from '@/components/size-groups'
import { CategoryCard } from '@/components/category-card'
import { CtaBand } from '@/components/cta-band'

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) return {}
  return {
    title: `${category.name} Manufacturing`,
    description: `${category.summary} Available in Missy, Petite and Plus sizes.`,
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) notFound()

  const others = categories.filter((c) => c.slug !== category.slug)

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
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
            <Image src={category.image} alt={`${category.name} sample garment`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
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

      <section className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 lg:px-8">
          {[
            { title: 'Styles we produce', items: category.styles },
            { title: 'Typical fabrics', items: category.fabrics },
            { title: 'Trims & finishing', items: category.details },
          ].map((group) => (
            <div key={group.title} className="flex flex-col gap-5 rounded-lg bg-card p-8">
              <h2 className="font-display text-xl font-bold">{group.title}</h2>
              <ul className="flex flex-col gap-3">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3 border-b pb-3 text-sm last:border-0 last:pb-0">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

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
