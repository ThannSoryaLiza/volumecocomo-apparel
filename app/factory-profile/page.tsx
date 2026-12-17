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
  { year: '2009', text: 'Founded in Phnom Penh with a single sewing line of 40 operators producing knit tops for a regional buyer.' },
  { year: '2013', text: 'Opened our in-house sampling studio and introduced CAD pattern making to support full-package development.' },
  { year: '2016', text: 'Added dedicated Petite and Plus fit blocks, becoming one of the few local factories specializing in all three size groups.' },
  { year: '2020', text: 'Moved to our purpose-built facility in the Special Economic Zone with automated cutting and 28 production lines.' },
  { year: '2024', text: 'Installed rooftop solar and achieved independent social and environmental compliance certifications.' },
  { year: 'Today', text: 'Producing 1.8 million garments per year for brands and retailers across four continents.' },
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
        image="/images/factory-exterior.png"
        imageAlt="The VulomeCocomo Apparel factory building in Phnom Penh"
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Our story" title="Started with one line. Grown through trust." />
          <p className="leading-relaxed text-muted-foreground">
            VulomeCocomo Apparel began with a simple belief: a garment factory in Cambodia could compete with anyone in the world on
            quality, not just on price. Our founders started with forty operators and a small order of knit tops, and they treated
            that first customer as if their future depended on it, because it did.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            That first customer is still with us today. Over the years, repeat business and referrals have shaped our growth far more
            than any sales campaign. Brands stay with us because their garments arrive as approved, their questions are answered
            quickly, and their customers come back for the fit.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            We chose to specialize deliberately. Instead of producing every possible product, we focus on four women’s wear
            categories, tops, dresses, shirts and skirts, and we invest heavily in the expertise needed to make them fit perfectly
            across Missy, Petite and Plus size groups.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-lg">
            <Image src="/images/team.png" alt="VulomeCocomo supervisors and operators on the factory floor" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-lg">
            <Image src="/images/sampling-room.png" alt="Pattern maker working in the sampling studio" fill sizes="25vw" className="object-cover" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-lg">
            <Image src="/images/sewing-closeup.png" alt="Close-up of precise stitching" fill sizes="25vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading eyebrow="Mission & values" title="What guides every garment we make." align="center"
            description="Our mission is to be the most reliable women’s wear manufacturing partner in Southeast Asia, delivering exceptional fit for every body while creating meaningful careers in Cambodia." />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <li key={value.title} className="flex flex-col gap-3 rounded-lg bg-card p-7">
                <span className="h-1 w-10 bg-accent" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold">{value.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading eyebrow="Our journey" title="Milestones along the way." />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-2 lg:grid-cols-3">
          {milestones.map((m) => (
            <li key={m.year} className="flex flex-col gap-3 bg-card p-8">
              <p className="font-display text-3xl font-bold text-primary">{m.year}</p>
              <p className="leading-relaxed text-muted-foreground">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col gap-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">Our people</p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">
              More than 1,200 skilled team members, most of whom have grown their careers with us.
            </h2>
            <p className="leading-relaxed text-primary-foreground/80">
              At the heart of VolumeCocomo and Cocovol Apparel (Cambodia) Inc. is a dedicated workforce of over 1,500 technicians, pattern makers, sample specialists, sewing operators, quality inspectors and logistics professionals in Phnom Penh.
              Rather than relying on short-term turnover, we invest in long-term training, safe working conditions and internal career advancement allowing operators to grow into line leaders, supervisors and department heads. 
            </p>
            <p className="leading-relaxed text-primary-foreground/80">
              That stability translates directly into consistent stitch quality, lower defect rates and dependable on time delivery for every international program we produce.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image src="/images/hero-factory.png" alt="Operators working on organized sewing lines" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
