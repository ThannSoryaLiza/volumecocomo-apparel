import type { Metadata } from 'next'
import Image from 'next/image'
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
    text: 'We measure, check and measure again. Consistent fit across every unit and every size group is the standard our reputation is built on.',
  },
  {
    title: 'Partnership',
    text: 'We think like an extension of your product team, sharing ideas to improve cost, construction and timelines rather than simply following orders.',
  },
  {
    title: 'Respect',
    text: 'Our people are our capability. Safe workplaces, fair pay, training and clear paths to advancement are non-negotiable.',
  },
  {
    title: 'Transparency',
    text: 'Clear communication, honest timelines and open-book audits. You always know where your order is and how it is being made.',
  },
]

export default function FactoryProfilePage() {
  return (
    <>
      <PageHero
        eyebrow="Factory profile"
        title="Craftsmanship from Cambodia, built for global brands."
        description="For more than fifteen years we have helped women’s wear brands turn their designs into well-made garments, delivered on time and produced responsibly."
        image="/images/story1.jpg"
        imageAlt="The VulomeCocomo Apparel factory building in Phnom Penh"
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Our story" title="Started with one line. Grown through trust." />
          <p className="leading-relaxed text-muted-foreground">
                Started with one line. Grown through trust.

VolumeCocomo Apparel began in Cambodia with a focused mission: to prove that local manufacturing can deliver world-class quality, consistency, and craftsmanship. Starting with a single production line, our team focused on mastering the fundamentals—treating every stitch, fabric selection, and delivery schedule with complete accountability.

Over the years, that commitment turned early buyers into long-term partners. Rather than chasing rapid expansion, we grew alongside the brands we serve—building our reputation through transparent communication, on-time shipments, and garments that meet exact specifications every season.

Today, our Phnom Penh operations—anchored by Cocovol Apparel (Cambodia) Inc.—bring together skilled technicians, pattern makers, and production specialists under one roof. From initial sample development to full-scale garment manufacturing, we remain driven by the same principle that launched our very first line: trust earned through every piece we make.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-lg">
            <Image src="/images/story1.jpg" alt="VulomeCocomo supervisors and operators on the factory floor" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="group relative aspect-square overflow-hidden rounded-lg">
            <Image src="/images/story2.jpg" alt="Pattern maker working in the sampling studio" fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="group relative aspect-square overflow-hidden rounded-lg">
            <Image src="/images/story3.jpg" alt="Close-up of precise stitching" fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading eyebrow="Mission & values" title="What guides every garment we make." align="center"
            description="Our mission is to be the most reliable women’s wear manufacturing partner in Southeast Asia, delivering exceptional fit for every body while creating meaningful careers in Cambodia." />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <li key={value.title} className="group flex flex-col gap-3 rounded-lg bg-card p-7 transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg">
                <span className="h-1 w-10 bg-accent" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold transition-colors group-hover:text-accent">{value.title}</h3>
                <p className="leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading eyebrow="Our journey" title="Milestones along the way." />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {milestones.map((m) => (
            <li
              key={m.year}
              className="flex flex-col items-start gap-5 rounded-xl border border-border bg-card p-7 shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-md sm:p-8"
            >
              <p className="rounded-full bg-secondary px-3.5 py-1.5 font-display text-sm font-bold tracking-wider text-primary">
                {m.year}
              </p>
              <p className="text-base leading-7 text-muted-foreground">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col gap-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">Our people</p>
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
          <div className="group relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image src="/images/story2.jpg" alt="Operators working on organized sewing lines" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
