import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { categories, sizeGroups } from '@/lib/site-data'
import { SectionHeading } from '@/components/page-hero'
import { SizeGroups } from '@/components/size-groups'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Women’s tops, dresses, shirts and skirts manufactured in Cambodia, each available in Missy, Petite and Plus size groups.',
}

export default function ProductsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6">
            <p className="rise font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">Product collection</p>
            <h1 className="rise font-display text-4xl font-bold leading-tight tracking-tight text-balance md:text-6xl [animation-delay:100ms]">
              Four categories. Three size groups. One standard of fit.
            </h1>
            <p className="rise max-w-xl text-lg leading-relaxed text-primary-foreground/85 text-pretty [animation-delay:200ms]">
              We focus on tops, dresses, shirts and skirts so our pattern makers, operators and quality team can master
              every construction. Each style is developed and graded for Missy, Petite and Plus, with separate fit
              approvals for every group.
            </p>
            <ul className="rise flex flex-wrap gap-2 [animation-delay:300ms]">
              {sizeGroups.map((group) => (
                <li key={group.name} className="rounded-full border border-primary-foreground/30 px-4 py-1.5 text-sm font-medium">
                  {group.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {categories.map((category, index) => (
              <Link
                key={category.slug}
                href={`#${category.slug}`}
                className={`group relative aspect-[3/4] overflow-hidden rounded-lg bg-muted ${index % 2 === 1 ? 'translate-y-8' : ''}`}
              >
                <Image
                  src={category.image}
                  alt={`${category.name} sample`}
                  fill
                  priority={index < 2}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-primary/85 px-4 py-3 font-display text-sm font-semibold">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="stitch-border" aria-hidden="true" />
      </section>

      <nav aria-label="Product categories" className="sticky top-18 z-40 border-b bg-background/95 backdrop-blur">
        <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 lg:px-8">
          {categories.map((category) => (
            <li key={category.slug}>
              <a
                href={`#${category.slug}`}
                className="inline-flex whitespace-nowrap border-b-2 border-transparent px-4 py-4 text-sm font-semibold text-muted-foreground transition-colors hover:border-accent hover:text-primary"
              >
                {category.name}
              </a>
            </li>
          ))}
          <li className="ml-auto">
            <a
              href="#compare"
              className="inline-flex whitespace-nowrap px-4 py-4 text-sm font-semibold text-muted-foreground hover:text-primary"
            >
              Compare
            </a>
          </li>
        </ul>
      </nav>

      <div className="flex flex-col">
        {categories.map((category, index) => (
          <section
            key={category.slug}
            id={category.slug}
            aria-labelledby={`${category.slug}-title`}
            className={`scroll-mt-36 py-24 ${index % 2 === 1 ? 'bg-secondary' : ''}`}
          >
            <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
              <div className={`relative lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={category.image}
                    alt={`Model wearing ${category.name.toLowerCase()} produced by VulomeCocomo`}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 right-4 w-2/5 overflow-hidden rounded-lg border-4 border-background shadow-xl md:right-8">
                  <div className="relative aspect-square">
                    <Image
                      src={category.detailImage}
                      alt={`Construction detail of ${category.name.toLowerCase()}`}
                      fill
                      sizes="(min-width: 1024px) 18vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-7 lg:col-span-6 lg:py-6">
                <div className="flex flex-col gap-4">
                  <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                    <span className="mr-3 inline-block h-0.5 w-8 bg-accent align-middle" aria-hidden="true" />
                    {category.tagline}
                  </p>
                  <h2 id={`${category.slug}-title`} className="font-display text-4xl font-bold tracking-tight md:text-5xl">
                    {category.name}
                  </h2>
                  <p className="text-lg leading-relaxed text-foreground/80 text-pretty">{category.summary}</p>
                  <p className="leading-relaxed text-muted-foreground">{category.description[1]}</p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {sizeGroups.map((group) => (
                    <div key={group.name} className="rounded-md border bg-card p-4">
                      <p className="font-display font-bold">{group.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{group.range}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Styles we produce</h3>
                  <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {category.styles.map((style) => (
                      <li key={style} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                        {style}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Typical fabrics</h3>
                  <ul className="flex flex-wrap gap-2">
                    {category.fabrics.map((fabric) => (
                      <li key={fabric} className="rounded-full bg-primary/8 px-3 py-1 text-xs font-medium text-primary">
                        {fabric}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-5 border-t pt-6 sm:flex-row sm:items-end sm:justify-between">
                  <dl className="flex gap-8 text-sm">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted-foreground">Minimum order</dt>
                      <dd className="mt-1 font-semibold">{category.moq}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted-foreground">Lead time</dt>
                      <dd className="mt-1 font-semibold">{category.leadTime}</dd>
                    </div>
                  </dl>
                  <Link
                    href={`/products/${category.slug}`}
                    className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    View {category.name} <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section id="compare" className="scroll-mt-36 border-t py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 lg:px-8">
          <SectionHeading
            eyebrow="At a glance"
            title="Compare our product programs."
            description="Indicative minimums and lead times for new styles. Repeat orders, fabric availability and combined programs across categories can shorten timelines and lower minimums."
          />
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">Comparison of product categories</caption>
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th scope="col" className="px-5 py-4 font-display font-semibold">Category</th>
                  <th scope="col" className="px-5 py-4 font-display font-semibold">Key fabrics</th>
                  <th scope="col" className="px-5 py-4 font-display font-semibold">Size groups</th>
                  <th scope="col" className="px-5 py-4 font-display font-semibold">Minimum order</th>
                  <th scope="col" className="px-5 py-4 font-display font-semibold">Lead time</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.slug} className="border-t bg-card">
                    <th scope="row" className="px-5 py-4">
                      <Link href={`/products/${category.slug}`} className="font-display font-bold hover:text-primary">
                        {category.name}
                      </Link>
                    </th>
                    <td className="px-5 py-4 text-muted-foreground">{category.fabrics.slice(0, 3).join(', ')}</td>
                    <td className="px-5 py-4">Missy · Petite · Plus</td>
                    <td className="px-5 py-4">{category.moq}</td>
                    <td className="px-5 py-4">{category.leadTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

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
    </>
  )
}
