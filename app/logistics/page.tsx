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
  { icon: Truck, title: 'Land & sea-air', text: 'Cross-border trucking to regional hubs and sea-air combinations through Singapore or Bangkok to balance speed and cost.' },
]

const transit = [
  { destination: 'Los Angeles, USA', sea: '18 – 22 days', air: '2 – 3 days' },
  { destination: 'New York, USA', sea: '30 – 35 days', air: '3 – 4 days' },
  { destination: 'Rotterdam, Netherlands', sea: '26 – 30 days', air: '2 – 3 days' },
  { destination: 'Felixstowe, UK', sea: '28 – 32 days', air: '2 – 3 days' },
  { destination: 'Sydney, Australia', sea: '16 – 20 days', air: '2 days' },
  { destination: 'Tokyo, Japan', sea: '10 – 14 days', air: '1 – 2 days' },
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
        image="/images/logistics-port.png"
        imageAlt="Container port in Sihanoukville, Cambodia, at golden hour"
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
          <Image src="/images/logistics.webp" alt="Workers loading export cartons into a shipping container" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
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

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-5 lg:gap-16 lg:px-8">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <SectionHeading
            eyebrow="Transit times"
            title="Indicative door-to-port timelines."
            description="Typical port-to-port transit from Cambodia. Actual times depend on carrier, routing and season we confirm exact schedules when booking."
          />
        </div>
        <div className="overflow-x-auto rounded-lg border lg:col-span-3">
          <table className="w-full min-w-[480px] text-left text-sm">
            <caption className="sr-only">Indicative transit times from Cambodia</caption>
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th scope="col" className="px-5 py-4 font-display font-semibold">Destination</th>
                <th scope="col" className="px-5 py-4 font-display font-semibold">Sea freight</th>
                <th scope="col" className="px-5 py-4 font-display font-semibold">Air freight</th>
              </tr>
            </thead>
            <tbody>
              {transit.map((row) => (
                <tr key={row.destination} className="border-t bg-card">
                  <th scope="row" className="px-5 py-4 font-medium">{row.destination}</th>
                  <td className="px-5 py-4 text-muted-foreground">{row.sea}</td>
                  <td className="px-5 py-4 text-muted-foreground">{row.air}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">Shipping services</p>
              <h2 className="font-display text-3xl font-bold leading-tight text-balance md:text-4xl">
                Packed, documented and booked by our own team.
              </h2>
            </div>
            <ul className="flex flex-col gap-6">
              {services.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <Icon className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold">{title}</h3>
                    <p className="mt-1 leading-relaxed text-primary-foreground/80">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image src="/images/cap-floor-l1.webp" alt="Packing team folding and bagging finished garments" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
