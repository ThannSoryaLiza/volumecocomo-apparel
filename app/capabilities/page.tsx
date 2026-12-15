import type { Metadata } from 'next'
import Image from 'next/image'
import { processSteps } from '@/lib/site-data'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'Production Capabilities',
  description:
    'Full-package garment production in Cambodia: design, sampling, CAD pattern making, automated cutting, 28 sewing lines, finishing and export logistics.',
}

const facilities = [
  { label: 'Factory floor area', value: '10,000 m²' },
  { label: 'Sewing lines', value: '28' },
  { label: 'Monthly capacity', value: '150,000 pcs' },
  { label: 'Sewing machines', value: '1,100+' },
  { label: 'Sample room capacity', value: '400 samples/month' },
  { label: 'Export port', value: 'Phnom Penh' },
  { label: 'Export port', value: 'Sihanoukville' },
]

const equipment = [
  'Gerber AccuMark CAD pattern and marker making',
  'Automated multi-ply fabric cutting system',
  'Fabric inspection and relaxing machines',
  'Juki and Brother single-needle lockstitch machines',
  'Overlock, coverstitch and flatlock machines',
  'Programmable buttonhole, button-attach and bartack units',
  'Smocking, shirring and elastic attachment machines',
  'Steam tunnel finishing and vacuum pressing tables',
  'Needle-detection and metal-detection conveyors',
]

const services = [
  {
    title: 'Full package (FOB)',
    text: 'We source and manage all fabrics and trims, develop samples, produce, inspect and ship. You approve; we handle the rest.',
  },
  {
    title: 'Cut, make & trim (CMT)',
    text: 'You supply fabric and trims, we handle cutting, sewing, finishing and packing to your specifications.',
  },
  {
    title: 'Private label development',
    text: 'Starting from mood boards or reference garments, our design team builds a cohesive collection with tech packs ready for production.',
  },
]

const stepImages = [
  '/images/cap-design.webp',
  '/images/cap-sampling.webp',
  '/images/cap-floor-l1.webp',
  '/images/cap-sewing.webp',
  '/images/cap-finishing-l5.webp',
]

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Production capabilities"
        title="Full-package women’s wear, engineered for scale and consistency."
        description="Our facility brings every stage of garment production under one roof, from first pattern to final carton, giving you speed, control and a single team accountable for results."
        image="/images/cap-floor-l1.webp"
        imageAlt="Production floor and sewing lines inside the VolumeCocomo factory"
      />

      <section className="border-b bg-card">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border md:grid-cols-[1fr_0.8fr_1.05fr_0.85fr_1.4fr_0.95fr_0.95fr]">
          {facilities.map((f, index) => (
            <div
              key={`${f.label}-${f.value}`}
              className={`flex min-w-0 flex-col items-center justify-center gap-1 bg-card px-2.5 py-5 text-center md:px-2 lg:px-3 lg:py-6 ${
                index === facilities.length - 1 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <dt className="order-2 text-[11px] leading-snug text-muted-foreground lg:text-xs">{f.label}</dt>
              <dd className="order-1 whitespace-nowrap font-display text-base font-bold leading-tight tracking-tight text-primary md:text-xs lg:text-base xl:text-lg">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-16 px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Production process"
          title="Five stages. One accountable team."
          description="Every order follows the same documented process, with sign-off points that keep you informed and in control."
        />
        <ol className="flex flex-col gap-16">
          {processSteps.map((step, index) => (
            <li key={step.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
              <div className={`relative aspect-[16/10] overflow-hidden rounded-lg ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <Image src={stepImages[index] ?? step.image} alt={step.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col gap-4">
                <p className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
                  Stage {index + 1} of {processSteps.length}
                </p>
                <h3 className="font-display text-3xl font-bold tracking-tight">{step.title}</h3>
                <p className="text-lg leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col gap-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">Machinery & technology</p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">
              Modern equipment, maintained by our in-house technical team.
            </h2>
            <p className="leading-relaxed text-primary-foreground/80">
              We continuously reinvest in machinery that improves accuracy and reduces handling. Our technicians maintain every machine
              on a preventive schedule, minimizing downtime and protecting delivery dates.
            </p>
            <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-lg">
              <Image src="/images/cap-sewing.webp" alt="Industrial sewing lines inside the VolumeCocomo factory" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ul className="flex flex-col self-center">
            {equipment.map((item) => (
              <li key={item} className="flex gap-4 border-b border-primary-foreground/15 py-4 last:border-0">
                <span className="mt-2 h-0.5 w-5 shrink-0 bg-accent" aria-hidden="true" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-24 lg:px-8">
        <SectionHeading eyebrow="Service models" title="Flexible ways to work together." align="center" />
        <ul className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <li key={s.title} className="flex flex-col gap-4 rounded-lg border bg-card p-8">
              <h3 className="font-display text-xl font-bold">{s.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ul>
        <div className="relative aspect-[21/9] overflow-hidden rounded-lg">
          <Image src="/images/cap-finishing-l5.webp" alt="Garment finishing, inspection tables, and production carts on the factory floor" fill sizes="100vw" className="object-cover" />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
