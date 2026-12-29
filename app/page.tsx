import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { categories, processSteps } from '@/lib/site-data'
import { SectionHeading } from '@/components/page-hero'
import { CategoryCard } from '@/components/category-card'
import { SizeGroups } from '@/components/size-groups'
import { CtaBand } from '@/components/cta-band'
import { productCatalogCategories } from '@/lib/product-catalog'
import { getActualDresses } from '@/lib/actual-dresses'
import { printDesigns } from '@/lib/print-data'

const highlights = [
  { value: '1,500+', label: 'Skilled team members' },
  { value: '28', label: 'Dedicated sewing lines' },
  { value: '7M', label: 'Garments per year' },
  { value: '98%', label: 'On-time delivery rate' },
]

const reasons = [
  {
    title: 'U.S. Design & Distribution, Direct Factory Execution',
    text: 'Coordinate directly with our New York showroom and Los Angeles headquarters alongside our owned Phnom Penh facility streamlining tech pack communication, accelerating sample approvals and ensuring single-source accountability without intermediary markups.',
  },
  {
    title: '30 Years of Proven Retail Reliability',
    text: 'Backed by three decades of manufacturing heritage since 1996 and over 1,400 containers shipped to major U.S. retail accounts, we execute to strict compliance standards, retail-ready packing specs and firm delivery windows.',
  },
  {
    title: 'Specialized Women\'s Wear Expertise',
    text: ' From polyester/spandex knit tops and dresses to structured woven programs across Missy, Petite and Plus size architectures, our dedicated lines and in-house pattern makers are built exclusively for women\'s apparel production. ',
  },
  {
    title: 'End-to-End In-House Control',
    text: 'Over 200 specialists in Phnom Penh manage CAD pattern making, sampling, material sourcing, automated cutting, sewing and AQL 2.5 inspection under one unified workflow maintaining spec consistency from first prototype to final shipment.',
  },
  {
    title: 'Strategic Cambodia Sourcing & Flexible Logistics',
    text: 'Leverage Cambodia\'s competitive manufacturing base, skilled garment workforce and multi-port export routing through Sihanoukville, Phnom Penh, or Vietnam for direct ocean freight to California. ',
  }
]

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const actualDresses = await getActualDresses().catch((error) => {
    console.error('Could not load homepage dress images:', error)
    return []
  })
  const topSample = productCatalogCategories.find((category) => category.slug === 'tops')?.products.find((product) => product.frontImage)
  const dressSample = actualDresses.find((dress) => dress.local_image)
  const registeredPrints = new Set(printDesigns.map((print) => print.printId.trim().toUpperCase()))
  const categorySamples: Record<string, { image?: string; style?: string; id?: string; registerNo?: string; printId?: string }> = {
    tops: topSample ? {
      image: topSample.frontImage,
      style: topSample.style,
      id: topSample.id,
      registerNo: topSample.registerNo,
      printId: topSample.printIds?.find((printId) => registeredPrints.has(printId.trim().toUpperCase())),
    } : {},
    dresses: dressSample ? {
      image: dressSample.local_image ?? undefined,
      style: dressSample.style,
      id: dressSample.cutno,
      registerNo: dressSample.RegisterNo ?? undefined,
      printId: dressSample.printno && registeredPrints.has(dressSample.printno.trim().toUpperCase()) ? dressSample.printno.trim() : undefined,
    } : {},
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <Image
          src="/images/cap-sewing.webp"
          alt="Rows of sewing lines on the VolumenCocomo Apparel factory floor in Cambodia"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/85 to-primary/35" aria-hidden="true" />
        <div className="mx-auto flex min-h-[75vh] max-w-7xl flex-col justify-center gap-6 px-5 py-20 sm:gap-8 sm:py-24 lg:min-h-[82vh] lg:px-8">
          <p className="rise inline-flex w-fit items-center gap-2.5 rounded-full border border-primary-foreground/15 bg-primary-foreground/10 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent backdrop-blur-sm sm:text-sm">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            Women’s wear manufacturer · Phnom Penh, Cambodia
          </p>
          <h1 className="rise max-w-4xl font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl [animation-delay:100ms]">
            Engineered fit. Uniform precision across every size.
          </h1>
          <p className="rise max-w-xl text-base leading-relaxed text-primary-foreground/85 text-pretty sm:text-lg [animation-delay:200ms]">
            VolumeCocomo Apparel Inc. produces tops, dresses, shirts and skirts for global brands and retailers built on dedicated fit blocks with precision pattern grading across Missy, Petite and Plus ranges, from first prototype to final shipment.
          </p>
          <div className="rise flex flex-col gap-3 sm:flex-row [animation-delay:300ms]">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-4 font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:bg-accent/90"
            >
              Request a Quote <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-md border border-primary-foreground/35 bg-primary-foreground/5 px-7 py-4 font-semibold backdrop-blur-sm transition-colors hover:bg-primary-foreground/15"
            >
              Explore Products
            </Link>
          </div>
        </div>
        <div className="stitch-border" aria-hidden="true" />
      </section>

      <section aria-label="Factory at a glance" className="border-b bg-card">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="flex flex-col gap-1 bg-card px-5 py-7 sm:px-6 sm:py-8 lg:px-8">
              <dt className="order-2 text-xs text-muted-foreground sm:text-sm">{item.label}</dt>
              <dd className="order-1 font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl md:text-4xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Who we are"
            title="A Cambodian factory built for international women’s wear programs."
          />
          <p className="leading-relaxed text-muted-foreground">
          Backed by 30 years of garment manufacturing heritage since 1996, Cocovol Apparel (Cambodia) Inc. aligns skilled Phnom Penh production with international retail specifications. Operating directly with our Los Angeles headquarters at VolumeCocomo Apparel Inc. We link U.S. product development to precision-controlled, high-volume apparel production.
          </p>
          <p className="leading-relaxed text-muted-foreground">
          Supported by over 200 team members and integrated in-house workflows including CAD pattern engineering, pre-production sampling, fabric and trim sourcing, inline quality control and export logistics, we execute seasonal tech packs into standardized knit and woven programs built for spec accuracy, consistent grading and on-time shipment. 
          </p>
          <Link href="/factory-profile" className="inline-flex w-fit items-center gap-2 font-semibold text-primary transition-all hover:gap-3">
            Read our story <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid min-h-[340px] grid-cols-5 grid-rows-5 gap-3 sm:min-h-[420px] sm:gap-4 lg:min-h-[460px]">
          <div className="group relative col-span-3 row-span-5 overflow-hidden rounded-xl shadow-md">
            <Image src="/images/cap-sewing.webp" alt="Seamstress guiding floral fabric through a sewing machine" fill sizes="(min-width: 1024px) 30vw, 60vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="group relative col-span-2 row-span-3 overflow-hidden rounded-xl shadow-md">
            <Image src="/images/factory.jpg" alt="Exterior of the VolumenCocomo Apparel factory building" fill sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="col-span-2 row-span-2 flex flex-col justify-center rounded-xl bg-accent p-4 text-accent-foreground shadow-md sm:p-5">
            <p className="font-display text-2xl font-bold sm:text-3xl">Since 1996</p>
            <p className="text-xs font-medium sm:text-sm">First Factory in Los Angeles</p>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="What we make"
              title="Four categories. Developed in depth."
              description=" Each category is assigned to dedicated production lines staffed by category specific operators, ensuring consistent construction and line efficiency validated across hundreds of bulk programs"
            />
            <Link href="/products" className="inline-flex shrink-0 items-center gap-2 font-semibold text-primary">
              All products <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard
                key={category.slug}
                category={category}
                image={categorySamples[category.slug]?.image}
                productStyle={categorySamples[category.slug]?.style}
                productId={categorySamples[category.slug]?.id}
                registerNo={categorySamples[category.slug]?.registerNo}
                printId={categorySamples[category.slug]?.printId}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-24 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Size groups"
              title="Three fit blocks, one consistent standard."
              description="Every category we produce is available in Missy, Petite and Plus. Each group is developed on its own block, not simply scaled up or down."
            />
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <Image
                src="/images/size1.webp"
                alt="Three models wearing garments in Petite, Missy and Plus sizes"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-contain p-2"
              />
            </div>
          </div>
        </div>
        <SizeGroups />
      </section>

      <section className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">How we work</p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">
              From tech pack to loaded container, under one roof.
            </h2>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                style={{ animationDelay: `${index * 100}ms` }}
                className="rise group flex flex-col overflow-hidden rounded-xl border border-primary-foreground/10 bg-primary-foreground/[0.04] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent/60 hover:bg-primary-foreground/[0.08] hover:shadow-lg motion-reduce:transition-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-foreground/5">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-primary/85 px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-widest text-accent backdrop-blur-sm">
                    Step {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h3 className="font-display text-base font-bold tracking-tight text-primary-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-primary-foreground/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative min-h-72 overflow-hidden rounded-xl shadow-md sm:min-h-96">
          <Image src="/images/showroom1.jpg" alt="The VolumenCocomo Apparel production team" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="Why partner with us" title="The advantages of producing with VolumeCocomo in Cambodia." />
          <ul className="flex flex-col gap-3">
            {reasons.map((reason) => (
              <li key={reason.title} className="flex gap-4 rounded-xl border border-transparent p-4 transition-colors hover:border-border hover:bg-card">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-sm">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-lg font-bold">{reason.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{reason.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
