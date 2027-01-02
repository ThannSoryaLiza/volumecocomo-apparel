import type { Metadata } from 'next'
import Image from 'next/image'
import { Anchor, Boxes, FileCheck2, Ship, Truck } from 'lucide-react'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'Logistics',
  description:
    'Export logistics from Cambodia: FOB and CIF shipping via Sihanoukville and Phnom Penh ports, air freight, customs documentation and retail-ready packing.',
}

const modes = [
  { icon: Ship, title: 'Sea freight', text: 'FCL and LCL shipments from Sihanoukville Autonomous Port and Phnom Penh Autonomous Port, with weekly sailings to major global hubs.' },
  { icon: Truck, title: 'Land & sea', text: 'Cross-border trucking to regional hubs and sea combinations through Singapore or Bangkok to balance speed and cost.' },
]

const transit = [
  {
    origin: 'Phnom Penh',
    originCountry: 'Cambodia',
    destination: 'Los Angeles',
    destinationCountry: 'USA',
    sea: '30 – 35 days',
  },
]

const services = [
  { icon: Boxes, title: 'Retail-ready packing', text: 'Folding, poly-bagging, hangers, size stickers, barcodes, price tickets and carton labelling to your distribution center requirements.' },
  { icon: FileCheck2, title: 'Export documentation', text: 'Commercial invoices, packing lists, certificates of origin (Form A, GSP, REX) and customs clearance handled in-house.' },
  { icon: Anchor, title: 'Flexible incoterms', text: 'FOB, FCA, CIF and DDP on request, working with your nominated forwarder or our established freight partners.' },
]

export default function LogisticsPage() {
  return (
    <>
      <PageHero
        eyebrow="Logistics"
        title="From our loading dock to your distribution center, on time."
        description="Reliable delivery is as important as quality. Our in-house shipping team plans every order backwards from your in-store date, coordinating packing, documentation and freight so goods leave Cambodia exactly when promised."
        image="/images/cap-floor-l1.webp"
        imageAlt="Garment production team working on the factory floor"
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Strategic location" title="Cambodia: duty-advantaged and well connected." />
          <p className="leading-relaxed text-muted-foreground">
            Our factory is located in Phnom Penh’s key manufacturing corridor with direct access to the capital's river port, 
            international airport and expressway routes to Sihanoukville, Cambodia’s deep sea port. Proximity to major Asian 
            textile suppliers simplifies the import of fabrics and trims and keeps customs clearance moving on schedule.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Cambodian made apparel benefits from preferential trade access to the European Union, the United Kingdom, Canada, 
            Japan, Australia and other markets. We handle all origin documentation in-house so our partners can claim those duty savings with confidence.
          </p>
          <dl className="grid grid-cols-3 gap-6 border-t pt-6">
            {[
              { value: '30+', label: 'Perferential trade markets' },
              { value: '2.5 hrs', label: 'To Sihanoukville deep-sea port' },
              { value: '100%', label: 'In-house origin documentation' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold text-primary">{stat.value}</dd>
                <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
          <Image src="/images/shipping1.webp" alt="Workers loading export cartons into a shipping container" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading eyebrow="Shipping modes" title="The right mode for every order." align="center" />
          <ul className="mx-auto grid w-full max-w-[50rem] gap-6 md:grid-cols-2">
            {modes.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="group flex flex-col gap-4 rounded-lg border border-transparent bg-card p-8 shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:border-border hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground motion-reduce:transition-none">
                  <Icon className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-start gap-12 px-5 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <SectionHeading
            eyebrow="Transit times"
            title="Indicative door-to-port timelines."
            description="Typical port-to-port transit from Cambodia. Actual times depend on carrier, routing and season; we confirm exact schedules when booking."
          />
          <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground shadow-sm">
            <Ship className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            <p className="leading-relaxed">
              Weekly FCL and LCL departures from Sihanoukville and Phnom Penh ports, with pre-booked space for peak retail windows.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-7">
          {transit.map((route) => (
            <div
              key={`${route.origin}-${route.destination}`}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <div className="flex items-center justify-between gap-4 bg-primary px-6 py-3.5 text-primary-foreground">
                <span className="font-display text-xs font-semibold uppercase tracking-wider">
                  Sea freight route
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-primary-foreground/85">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Weekly sailings
                </span>
              </div>

              <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4 sm:p-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Origin
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-foreground sm:text-2xl">
                    {route.origin}
                  </p>
                  <p className="text-sm text-muted-foreground">{route.originCountry}</p>
                </div>

                <div className="flex items-center gap-3 sm:min-w-36" aria-hidden="true">
                  <span className="size-2 shrink-0 rounded-full bg-accent" />
                  <span className="h-px flex-1 border-t border-dashed border-border" />
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Ship className="size-4" />
                  </span>
                  <span className="h-px flex-1 border-t border-dashed border-border" />
                  <span className="size-2 shrink-0 rounded-full bg-primary" />
                </div>

                <div className="sm:text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Destination
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-foreground sm:text-2xl">
                    {route.destination}
                  </p>
                  <p className="text-sm text-muted-foreground">{route.destinationCountry}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-secondary/40 px-6 py-4 sm:px-8">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Estimated sea freight transit
                  </p>
                </div>
                <p className="rounded-lg bg-card px-4 py-1.5 font-display text-lg font-bold text-primary shadow-sm ring-1 ring-border">
                  {route.sea}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="flex flex-col gap-8 lg:col-span-6">
            <div className="flex flex-col gap-4">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                <span className="mr-3 inline-block h-0.5 w-8 bg-accent align-middle" aria-hidden="true" />
                Shipping services
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight text-balance md:text-4xl">
                Packed, documented and booked by our own team.
              </h2>
            </div>
            <ul className="flex flex-col gap-4">
              {services.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex items-start gap-4 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-primary-foreground/80">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 shadow-xl lg:aspect-square">
              <Image
                src="/images/shipping.jpg"
                alt="Packing team folding and bagging finished garments"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}