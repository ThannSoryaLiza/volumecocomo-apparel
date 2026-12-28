import type { Metadata } from 'next'
import Image from 'next/image'
import { CertificationCard } from '@/components/certification-card'
import { CheckpointCard, type Checkpoint } from '@/components/checkpoint-card'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'Compliance',
  description:
    'Inline and final AQL inspection, measurement control for Missy, Petite and Plus sizes, and responsible, audited production at VolumeCocomo Apparel.',
}

const checkpoints: Checkpoint[] = [
  {
    stage: 'PATTERN /SAMPLING /FITTING',
    text: 'Pattern Making 28 Pattern Makers. Sample Making Capable of producing 1000 styles per month. Fitting - Full range of fit models are available from Plus, Missy, Petite, Juniors and Girls 7-16.',
    photos: [
      {
        title: 'Pattern making',
        image: '/images/cutting.webp',
        alt: 'Pattern maker planning garment designs in a studio',
      },
      {
        title: 'Sampling',
        image: '/images/sewing-1.webp',
        alt: 'Designer developing garment patterns and samples',
      },
      {
        title: 'Fitting',
        image: '/images/fitting-1.webp',
        alt: 'Quality team measuring a garment during fitting',
      },
    ],
  },
  {
    stage: 'SEWING',
    text: 'Sewing - Direct Sewing Facilities over 800,000 pieces per month.',
    photos: [
      {
        title: 'Sewing',
        image: '/images/sewing.webp',
        alt: 'Garment workers sewing apparel on industrial sewing machines',
      },
      {
        title: 'Sewing',
        image: '/images/fitting1.jpg',
        alt: 'Garment workers sewing apparel on industrial sewing machines',
      },
      {
        title: 'Sewing',
        image: '/images/sewing2.webp',
        alt: 'Garment workers sewing apparel on industrial sewing machines',
      },
    ],
  },
  {
    stage: 'CUTTING',
    text: 'Cutting - Capable of producing 800,000 to 1,000,000 pieces per month.',
    photos: [
      {
        title: 'Cutting',
        image: '/images/cutting1.webp',
        alt: 'Garment team cutting fabric in the cutting room',
      },
      {
        title: 'Cutting',
        image: '/images/cutting2.webp',
        alt: 'Garment team cutting fabric in the cutting room',
      },{
        title: 'Cutting',
        image: '/images/cutting3.webp',
        alt: 'Garment team cutting fabric in the cutting room',
      },
    ],
  },
  {
    stage: 'SUBLIMATION / SILKSCREEN',
    text: 'Sublimation / Silkscreen - 20 sublimation machines with a capacity of 160,000 pieces per month and full range of silkscreen capabilities.',
    photos: [
      {
        title: 'Silkscreen',
        image: '/images/silkscreen.webp',
        alt: 'Silkscreen printing machines in a garment production facility',
      },
      {
        title: 'Sublimation',
        image: '/images/sublimation.webp',
        alt: 'Sublimation equipment and fabric in a garment production facility',
      },
      {
        title: 'Sublimation',
        image: '/images/sublimation1.webp',
        alt: 'Large-format sublimation transfer printers in the garment printing room',
      },
      // {
      //   title: 'Sublimation',
      //   image: '/images/cutting3.png',
      //   alt: 'Sublimation equipment and fabric in a garment production facility',
      // },
    ],
  },
]

const compliance = [
  { title: 'Social compliance', text: 'Regular independent social audits, fair wage policies, freedom of association and zero tolerance for child or forced labor.' },
  { title: 'Health & safety', text: 'Fire-safety systems, clearly marked exits, regular drills, on-site clinic and trained first-aid teams on every floor.' },
  { title: 'Environment', text: 'Rooftop solar, LED lighting, fabric waste recycling programs and responsible chemical management.' },
  { title: 'Product safety', text: 'Needle and metal detection, restricted-substance testing and labeling that meets destination-market regulations.' },
]

const certifications = [
  { image: '/images/ILO.webp', alt: 'ILO qualified certified facility logo' },
  { image: '/images/global-cert.webp', alt: 'Global Winfashion network certified facility logo' },
  { image: '/images/c-tpat.webp', alt: 'Certified member logo' },
]

export default function CompliancePage() {
  return (
    <>
      <PageHero
        eyebrow="Quality & compliance"
        title="Quality control integrated throughout every stage of production."
        description="Our quality management process focuses on defect prevention through material inspection, in-line production checks and final garment inspection. Combined with responsible manufacturing practices, workplace safety standards and compliance monitoring, we maintain consistent product quality and production accountability from raw materials to final shipment."
        image="/images/compliance-hero.webp"
        imageAlt="Quality team inspecting and measuring garments on mannequins"
      />

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <SectionHeading eyebrow="Quality system" title="Four checkpoints between fabric and carton." />
            <p className="leading-relaxed text-muted-foreground">
              A garment that fails at final inspection has already cost time, fabric and labor. That is why our quality team works
              alongside production from the moment materials arrive. Each checkpoint has clear standards, trained inspectors and recorded
              results, so problems are identified early and corrected at the source.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Measurement control is especially important for a factory working across three size groups. We maintain separate
              approved spec sheets and tolerance tables for Missy, Petite and Plus, and inspectors check against the correct sheet
              for every bundle.
            </p>
          </div>
          <div className="relative mx-auto aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-lg">
            <Image src="/images/cutting.webp" alt="Inspector checking garment measurements against a spec sheet" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
          </div>
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-4">
          {checkpoints.map((c, index) => (
            <CheckpointCard key={c.stage} checkpoint={c} index={index} />
          ))}
        </ol>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading
            eyebrow="Responsible production"
            title="A supply chain you can stand behind."
            description="We welcome brand audits and maintain open, documented policies covering our people, our facility and our environmental footprint."
            align="center"
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {compliance.map((c) => (
              <li key={c.title} className="flex flex-col gap-3 rounded-lg bg-card p-7">
                <span className="h-1 w-10 bg-accent" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold">{c.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="global-winfashion-profile"
        className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-16 lg:px-8"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg ">
          <Image
            src="/images/Global.webp"
            alt="Illustration of a globe connected to computer screens showing apparel design and order information"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Global operations" title="Global Winfashion Profile" />
          <ul className="flex flex-col gap-5">
            <li className="flex items-start gap-3">
              <span className="mt-2 size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <p className="leading-relaxed text-muted-foreground">
                Our advanced integrated operating system provides real-time visibility and control over every stage of the manufacturing process, from initial design and product development to final shipment. Through connected technology, we maintain direct communication between our New York, Los Angeles, and Cambodia production facilities, ensuring efficient order tracking, smooth coordination, and greater transparency throughout the entire process.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <p className="leading-relaxed text-muted-foreground">
                Our global communication network and linked operating systems enable seamless collaboration across all locations. By combining digital technology, video conferencing, and real-time information sharing, our teams can make faster decisions, improve production efficiency, and maintain consistent quality while delivering reliable service and competitive costs to our customers worldwide.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <SectionHeading eyebrow="Certifications" title="Independently audited, openly shared." align="center" />
          <p className="text-lg font-medium leading-relaxed">
            VolumeCocomo prides itself on our multi-agency certification and compliance programs to insure standards
            of quality and service that our customers expect.
          </p>
          <p className="text-sm text-muted-foreground">Certification names shown are sample placeholders for this demonstration site.</p>
        </div>
        <ul aria-label="Certifications" className="mx-auto mt-12 grid w-full max-w-5xl gap-6 sm:grid-cols-3">
          {certifications.map((certification) => (
            <CertificationCard key={certification.image} {...certification} />
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  )
}
