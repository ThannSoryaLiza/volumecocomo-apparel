import type { Metadata } from 'next'
import { processSteps } from '@/lib/site-data'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'Factory Profile',
  description:
    'Learn about VulomeCocomo Apparel Inc., a women’s wear garment factory in Phnom Penh, Cambodia, and the people, values and history behind our production.',
}

const milestones = [
  {
    year: '1996',
    text: "Started our apparel journey with a focus on women's fashion, building the early design, sourcing and supply chain foundations that would grow into VolumeCocomo Apparel Inc. in Los Angeles.",
  },
  {
    year: '2006',
    text: "Founded our Cambodia manufacturing facility in Phnom Penh (Phum Trapeang Thleung, Sangkat Chaom Chao) by U.S. shareholders to produce women's knit and woven apparel for our Los Angeles parent company.",
  },
  {
    year: '2014',
    text: 'Transitioned local manufacturing operations to Cocovol Apparel (Cambodia) Inc. unifying in-house pattern making, sample making, material purchasing, IT and production under one roof.',
  },
  {
    year: '2015',
    text: 'Completed final direct shipments under the original VCAC entity (reaching nearly 500 containers exported) while opening a New York showroom at 525 Seventh Avenue.',
  },
  {
    year: '2016',
    text: 'Scaled full-capacity exports under Cocovol Apparel (Cambodia) Inc. routing multi-container shipments of polyester/spandex tops and dresses via Vietnam to California.',
  },
  {
    year: '2022',
    text: 'Surpassed $20.2 million in annual U.S. import value from our Phnom Penh facility, strengthening long-term supply partnerships with major U.S. retail buyers.',
  },
  {
    year: 'Today',
    text: 'Operating with over 200 Phnom Penh staff and 1,400+ containers shipped to our 4166 Bandini Blvd headquarters in Los Angeles, marking three decades of craftsmanship and global trust.',
  },
]

const values = [
  {
    title: 'Precision',
    text: 'We follow approved tech packs, measurement specifications, grading standards and quality control procedures to ensure consistent fit, construction accuracy and product quality across every production run.',
  },
  {
    title: 'Manufacturing Partnership',
    text: 'We collaborate with clients on fabric selection, garment construction, sample development, production efficiency and cost optimization to meet design requirements and delivery targets.',
  },
  {
    title: 'People & Development',
    text: 'We invest in workforce training, technical skills development, workplace safety and professional growth to build a skilled, responsible and sustainable manufacturing team.',
  },
  {
    title: 'Production Transparency',
    text: 'We maintain clear communication, production progress monitoring, quality inspection records and compliance documentation throughout every stage of the manufacturing process.',
  },
]

const facilityStats = [
  { label: 'Factory floor area', value: '10,000 m²' },
  { label: 'Sewing lines', value: '28' },
  { label: 'Monthly capacity', value: '150,000 pcs' },
  { label: 'Sewing machines', value: '1,100+' },
  { label: 'Sample room capacity', value: '400 samples/month' },
  { label: 'Export port', value: 'Phnom Penh' },
]

const equipment = [
  'Gerber AccuMark CAD systems for pattern engineering and marker optimization',
  'Automated multi-ply spreading and cutting systems',
  '4-point fabric inspection and tension-free relaxing machines',
  'Juki and Brother single-needle lockstitch production machines',
  'Industrial overlock, coverstitch and flatlock seamers',
  'Programmable buttonhole, button-attach and bartack units',
  'Dedicated smocking, shirring, and elastic-metering machines',
  'Steam tunnel finishers and heated vacuum pressing tables',
  'Conveyorized needle-detection and metal-detection units',
]

const serviceModels = [
  {
    title: 'Full package (FOB)',
    text: 'We manage fabric and trim sourcing, sampling, production, quality inspection, and export shipping.',
  },
  {
    title: 'Cut, make & trim (CMT)',
    text: 'You supply fabrics and trims; we handle cutting, sewing, finishing, and packing to your specifications.',
  },
  {
    title: 'Private label development',
    text: 'From mood boards and reference garments to technical packs, samples, and production-ready collections.',
  },
]

export default function FactoryProfilePage() {
  return (
    <>
      <PageHero
        eyebrow="Factory profile"
        title="Craftsmanship from Cambodia, built for global brands."
        description="For more than fifteen years we have helped women’s wear brands turn their designs into well-made garments, delivered on time and produced responsibly."
        image="/images/fitting1.jpg"
        imageAlt="The VulomeCocomo Apparel factory building in Phnom Penh"
      />

      <section className="border-b bg-card" aria-label="Factory statistics">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-6">
          {facilityStats.map((stat) => (
            <div
              key={`${stat.label}-${stat.value}`}
              className="flex min-h-24 min-w-0 flex-col items-center justify-center gap-1 bg-card px-3 py-4 text-center sm:min-h-28 sm:px-4 sm:py-5"
            >
              <dt className="order-2 text-xs leading-snug text-muted-foreground sm:text-sm">{stat.label}</dt>
              <dd className="order-1 font-display text-base font-bold leading-tight tracking-tight text-primary sm:text-lg lg:text-xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Our story" title="Vertical execution. Engineered for scale" />
          <p className="leading-relaxed text-muted-foreground">
                Volumecocomo Apparel (Cambodia) Inc. is a full service garment manufacturer, wholesaler and exporter headquartered in Trapeang Thloeung Village, Sangkat Choamchao, Khan Pou Senchey, Phnom Penh. Operating a vertically integrated supply chain, we control every stage from design research, tech pack development and material sourcing to bulk production and quality assurance supported by dedicated offices in New York, Los Angeles, China, Korea and Cambodia.
          </p>
          <p className="leading-relaxed text-muted-foreground">Structured for high volume, rapid turnaround production and ongoing replenishment programs, we export primarily via ocean freight to global fashion retailers through the ports of Los Angeles and Long Beach, California. Our core production covers women's, men's, and children's categories spanning knit programs (tops, dresses, jumpsuits, tees, pullovers and cardigans) alongside woven corporate wear, cotton and synthetic dresses and custom ready to wear lines. </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-lg">
            <img src="/images/factory1.webp" alt="VulomeCocomo supervisors and operators on the factory floor" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="group relative aspect-square overflow-hidden rounded-lg">
            <img src="/images/factory2.jpg" alt="Pattern maker working in the sampling studio" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="group relative aspect-square overflow-hidden rounded-lg">
            <img src="/images/story3.jpg" alt="Close-up of precise stitching" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </div>
      </section>

      <section id="capabilities" className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading
            eyebrow="Production capabilities"
            title="Controlled milestones. Zero guesswork from CAD to cargo."
            description="Every program runs on a documented critical path with formal sign off gates at each stage giving your team full visibility over approvals, inline quality checks and delivery readiness from initial development through final shipment."
          />
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <li key={step.title} className="group overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm transition-shadow hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1.5 font-display text-sm font-semibold tracking-wider text-primary-foreground">
                    {String(index + 1).padStart(2, '0')} / {String(processSteps.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-col gap-3 p-6 sm:p-7">
                  <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">{step.title}</h3>
                  <p className="text-base leading-7 text-foreground/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="MACHINERY & TECHNOLOGY"
          title="Maintained for uptime. Calibrated for spec accuracy."
          description="Our dedicated in-house engineering team executes scheduled preventive maintenance across all cutting, sewing, and finishing machinery minimizing unplanned downtime, keeping stitch and measurement tolerances locked in and safeguarding ex factory delivery dates."
          align="center"
        />
        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="group relative min-h-72 overflow-hidden rounded-xl border border-border shadow-md sm:min-h-88">
            <img
              src="/images/cap-sewing.webp"
              alt="Industrial sewing lines inside the VolumeCocomo factory"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {equipment.map((item, index) => (
              <li
                key={item}
                className={`flex min-h-20 items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md ${
                  index === equipment.length - 1 && equipment.length % 2 === 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-xs font-bold text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm leading-relaxed text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-20 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading eyebrow="Service models" title="Flexible ways to work together." align="center" />
          <ul className="grid gap-5 md:grid-cols-3">
            {serviceModels.map((service, index) => (
              <li
                key={service.title}
                className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold tracking-widest text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="h-0.5 w-8 bg-accent/60 transition-all duration-300 group-hover:w-12 group-hover:bg-accent" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold">{service.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{service.text}</p>
              </li>
            ))}
          </ul>
          <div className="group relative aspect-[16/9] overflow-hidden rounded-xl border border-border shadow-md sm:aspect-[21/9]">
            <img
              src="/images/fitting1.jpg"
              alt="Garment finishing, inspection tables, and production carts on the factory floor"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading
            eyebrow="Mission & values"
            title="Engineering quality, consistency and trust into every garment."
            align="center"
            description="Our mission is to be a trusted women's apparel manufacturing partner in Southeast Asia, delivering precision garment construction, consistent product quality and production reliability while developing skilled manufacturing talent in Cambodia."
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <li
                key={value.title}
                className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg"
              >
                <span className="h-1 w-10 bg-accent transition-all duration-300 group-hover:w-14" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold transition-colors group-hover:text-primary">{value.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground sm:text-base">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Our journey" title="Milestones along the way." />
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {milestones.map((m, index) => {
              const isLatest = index === milestones.length - 1
              return (
                <li
                  key={m.year}
                  className={
                    isLatest
                      ? 'flex flex-col items-start justify-between gap-4 rounded-xl border border-primary/20 bg-primary p-7 text-primary-foreground shadow-md md:col-span-2 sm:p-8 lg:col-span-3 lg:flex-row lg:items-center lg:gap-10'
                      : 'flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-7 shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:border-primary/25 hover:shadow-md sm:p-8'
                  }
                >
                  <p
                    className={
                      isLatest
                        ? 'shrink-0 rounded-full bg-accent px-4 py-1.5 font-display text-sm font-bold tracking-wider text-accent-foreground'
                        : 'rounded-full bg-secondary px-3.5 py-1.5 font-display text-sm font-bold tracking-wider text-primary'
                    }
                  >
                    {m.year}
                  </p>
                  <p className={isLatest ? 'text-base leading-7 text-primary-foreground/90' : 'text-base leading-7 text-muted-foreground'}>
                    {m.text}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="flex flex-col gap-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              <span className="mr-3 inline-block h-0.5 w-8 bg-accent align-middle" aria-hidden="true" />
              Our people
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">
              More than 1500 skilled team members, most of whom have grown their careers with us.
            </h2>
            <p className="leading-relaxed text-primary-foreground/80">
              Our workforce is the heart of our capability. New operators complete a structured training program before joining a
              line, and experienced operators can progress to line leader, quality inspector, technician and supervisor roles through
              our in-house academy. Over seventy percent of our supervisors started on the sewing floor.
            </p>
            <p className="leading-relaxed text-primary-foreground/80">
              We provide on-site health care, a canteen with subsidized meals, transport support and a childcare allowance, because a
              stable, supported team produces better garments.
            </p>
          </div>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-primary-foreground/10 shadow-xl">
            <img src="/images/story2.jpg" alt="Operators working on organized sewing lines" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
