import type { Metadata } from 'next'
import Image from 'next/image'
import { Globe2, Leaf, ScanSearch, ShieldCheck, Users, Video } from 'lucide-react'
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
    stage: ' PATTERN MAKING, SAMPLING & FITTING',
    text: 'Our technical development team includes 28 pattern makers, supported by sample-making facilities capable of developing up to 1,000 styles per month. Fit development covers Missy, Petite and Plus ensuring accurate garment proportions and size specifications.',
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
    stage: 'SEWING & ASSEMBLY',
    text: 'Our direct sewing facilities have a production capacity of over 800,000 pieces per month, supported by industrial sewing operations and garment assembly processes for knit and woven apparel.',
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
    stage: 'FABRIC CUTTING',
    text: 'Our cutting facilities process approximately 800,000–1,000,000 pieces per month, supporting bulk production through fabric spreading, marker planning, precision cutting and bundle preparation.',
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
    stage: 'SUBLIMATION & SILK SCREEN PRINTING',
    text: 'Our printing facilities operate 20 sublimation machines with a combined capacity of up to 160,000 pieces per month, alongside silk screen printing capabilities for customized garment graphics and decorative applications.',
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
  { icon: Users, title: 'Social compliance', text: 'Regular independent social audits, fair wage policies, freedom of association and zero tolerance for child or forced labor.' },
  { icon: ShieldCheck, title: 'Health & safety', text: 'Fire-safety systems, clearly marked exits, regular drills, on-site clinic and trained first-aid teams on every floor.' },
  { icon: Leaf, title: 'Environment', text: 'Rooftop solar, LED lighting, fabric waste recycling programs and responsible chemical management.' },
  { icon: ScanSearch, title: 'Product safety', text: 'Needle and metal detection, restricted-substance testing and labeling that meets destination-market regulations.' },
]

const certifications = [
  {
    image: '/images/ILO.webp',
    alt: 'ILO qualified certified facility logo',
    badge: 'Labor Standards',
    title: 'ILO Qualified Facility',
    subtitle: 'Certified Facility #99999',
    summary: 'Independent workplace assessments supporting fair labor practices, safe working conditions, and transparent compliance.',
  },
  {
    image: '/images/global-cert.webp',
    alt: 'Global Winfashion network certified facility logo',
    badge: 'Network Certified',
    title: 'Global Winfashion',
    subtitle: 'Authorized Network Facility',
    summary: 'Connected quality, production visibility, and multi-hub operational coordination across Los Angeles and Cambodia.',
  },
  {
    image: '/images/c-tpat.webp',
    alt: 'Certified member logo',
    badge: 'Supply Chain Security',
    title: 'C-TPAT Certified Member',
    subtitle: 'Member #25722971',
    summary: 'Verified customs-trade partnership standards protecting cargo integrity and secure international export logistics.',
  },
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

      <section className="bg-secondary py-20 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading
            eyebrow="Responsible production"
            title="A supply chain you can stand behind."
            description="We welcome brand audits and maintain open, documented policies covering our people, our facility and our environmental footprint."
            align="center"
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {compliance.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-7 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="h-0.5 w-8 bg-accent/60 transition-all duration-300 group-hover:w-12 group-hover:bg-accent" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="global-winfashion-profile"
        className="border-b border-border"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-card shadow-md sm:aspect-[4/5]">
              <Image
                src="/images/Global.webp"
                alt="Illustration of a globe connected to computer screens showing apparel design and order information"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-contain p-5 sm:p-8"
              />
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <SectionHeading
              eyebrow="Global operations"
              title="Connected operations. Integrated manufacturing. Worldwide coordination."
              description="Connected workflows across our Los Angeles and Cambodia teams keep product development, production monitoring, and final shipment aligned."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <Globe2 className="size-5" aria-hidden="true" />
                  </span>
                  <span className="h-0.5 w-8 bg-accent/60 transition-all group-hover:w-12 group-hover:bg-accent" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold">End-to-end visibility</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Integrated operating systems track every stage of the apparel manufacturing lifecycle from product development and order processing to production monitoring and final shipment streamlining workflows and order tracking.
                </p>
              </div>

              <div className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <Video className="size-5" aria-hidden="true" />
                  </span>
                  <span className="h-0.5 w-8 bg-accent/60 transition-all group-hover:w-12 group-hover:bg-accent" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold">Centralized collaboration</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Through digital information sharing, video conferencing, and centralized coordination, our teams align on production planning, technical requirements, quality standards, and delivery schedules for faster decision-making.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6 text-sm">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Connected hubs
              </span>
              <ul className="flex flex-wrap items-center gap-2.5">
                <li className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-foreground shadow-xs sm:text-sm">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Los Angeles
                </li>
                <li className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-foreground shadow-xs sm:text-sm">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Cambodia
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/35 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
            <SectionHeading eyebrow="Certifications & Compliance" title="Verified standards. Transparent accountability." align="center" />
            <p className="text-base font-medium leading-relaxed text-foreground/90 sm:text-lg">
              We are committed to maintaining recognized industry standards through independent audits, compliance assessments and continuous improvement programs. Our certification and audit documentation supports transparency in manufacturing practices, workplace conditions, product quality and operational responsibility.
            </p>
            <p className="text-sm text-muted-foreground">
              We welcome customers and business partners to review applicable certifications, audit reports and compliance documentation.
            </p>
          </div>
          <ul aria-label="Certifications" className="mx-auto mt-12 grid w-full max-w-6xl gap-6 sm:grid-cols-3">
            {certifications.map((certification) => (
              <CertificationCard key={certification.image} {...certification} />
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
