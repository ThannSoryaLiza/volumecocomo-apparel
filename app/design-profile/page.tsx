import type { Metadata } from 'next'
import Image from 'next/image'
import { Palette, PenTool, Ruler, Shirt } from 'lucide-react'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'Design Profile',
  description:
    'The VulomeCocomo design and development studio: trend research, CAD pattern making, fabric sourcing and fit development for Missy, Petite and Plus.',
}

const services = [
  {
    icon: PenTool,
    title: 'Trend & concept development',
    text: 'Our designers track runway, street and retail trends across the US, EU and Japanese markets and translate them into seasonal concept boards, silhouettes and print directions tailored to your customer and price point.',
  },
  {
    icon: Palette,
    title: 'Fabric, color & print',
    text: 'We maintain a library of more than 2,000 fabric swatches from regional mills. Our team manages lab dips, strike-offs and print engineering, so color and print approvals move quickly and stay consistent in bulk.',
  },
  {
    icon: Ruler,
    title: 'CAD pattern & grading',
    text: 'Patterns are built digitally on Missy, Petite and Plus base blocks, then graded with size-group-specific rules. Digital markers are shared with the cutting room to protect fabric yield from the very first sample.',
  },
  {
    icon: Shirt,
    title: 'Fit & sample development',
    text: 'Proto, fit, size-set and pre-production samples are made in our own sample room and fit on live models for each size group. Fit comments, photos and measurements are documented and shared within 48 hours.',
  },
]

const workflow = [
  { title: 'Brief', text: 'We start from your tech pack, a reference garment, a sketch or simply a target customer and price.' },
  { title: 'Concept', text: 'Mood boards, silhouettes, fabric and trim proposals are presented for review and selection.' },
  { title: 'Proto', text: 'First samples are produced within 7 to 10 working days with costing included.' },
  { title: 'Fit', text: 'Live fit sessions for Missy, Petite and Plus with detailed comments and pattern corrections.' },
  { title: 'Approve', text: 'Size-set and pre-production samples are sealed as the standard for bulk production.' },
]

const garmentCategories = [
  {
    title: 'Tops',
    singular: 'Top',
    images: [
      '/images/251857_0001.webp',
      '/images/251959_0002.webp',
      '/images/251975_0003.webp',
      '/images/252689_0002.webp',
      '/images/254628_0001.webp',
      '/images/254633_0001.webp',
      '/images/3ASF2B5995426A_HOUS_0002.webp',
      '/images/3CCL5D0995303A_HOUS_0001.webp',
      '/images/3DY87W695607I_HOUS_0001.webp',
      '/images/3DY99V095149_HOUS_0001.webp',
      '/images/3HAM8D3295254E_HOUS_0001.webp',
      '/images/3MFL95452A_HOUS_0002.webp',
    ],
  },
  {
    title: 'Shirts',
    singular: 'Shirt',
    images: [
      '/images/3AWB0D5895590A_HOUS_0001.webp',
      '/images/3CNP4D6395643_HOUS_0001.webp',
      '/images/3CTP4D9995256_HOUS_0001.webp',
      '/images/3EOB3D2195613_HOUS_0001.webp',
      '/images/3NTC3D4695001B_HOUS_0001.webp',
      '/images/3WSG3D1394993L_HOUS_0001.webp',
      '/images/3WSG3D1395643_HOUS_0001.webp',
      '/images/3YY2D4695555C_HOUS_0001.webp',
      '/images/3YYE7B1595352B_HOUS_0001.webp',
    ],
  },
  {
    title: 'Dresses',
    singular: 'Dress',
    images: [
      '/images/1_0005.webp',
      '/images/250623_0001.webp',
      '/images/250624_0001.webp',
      '/images/251358_0003.webp',
      '/images/251672_0003.webp',
      '/images/251783_0017.webp',
      '/images/252521_0001.webp',
      '/images/252629_0002.webp',
      '/images/253679_0001.webp',
      '/images/254645_0002.webp',
      '/images/2_0007.webp',
      '/images/3AHT4D8195637B_HOUS_0001.webp',
      '/images/3AYY3D5495649_HOUS_0001.webp',
      '/images/3CNP4D9391289A_HOUS_0001.webp',
      '/images/3CNP4D9494817G_HOUS_0001.webp',
      '/images/3CRC3D8895637_HOUS_0001.webp',
      '/images/3CRC3D8895655A_HOUS_0001.webp',
      '/images/3DY4D1591856A_HOUS_0001.webp',
      '/images/3GST5D3994229H_HOUS_0001.webp',
      '/images/3GST8C3294746_HOUS_0002.webp',
      '/images/3HC3D9995637A_HOUS_0001.webp',
      '/images/3MES4D5094927D_HOUS_0001.webp',
      '/images/3MES5D4795173C_HOUS_0001.webp',
      '/images/3MES9C3595101D_HOUS_0003.webp',
      '/images/3MEZ5D4894177E_HOUS_0001.webp',
      '/images/3NTC95641A_HOUS_0001.webp',
      '/images/3SFN4D2094834D_HOUS_0001.webp',
      '/images/3SFN4D6095161I_HOUS_0001.webp',
      '/images/3TSY3D8994704A_HOUS_0001.webp',
      '/images/3WSG4D2594706_HOUS_0001.webp',
    ],
  },
]
export default function DesignProfilePage() {
  return (
    <>
      <PageHero
        eyebrow="Design profile"
        title="A design studio inside the factory, built to speed up your season."
        description="Our in-house design and development team turns ideas into production-ready garments. Because designers, pattern makers and sample sewers sit next to the production floor, every design is engineered to be beautiful, wearable and efficient to manufacture."
        image="/images/design-studio.png"
        imageAlt="Designer sketching dress concepts with fabric swatches in the VulomeCocomo studio"
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Our studio" title="From mood board to pre-production sample." />
          <p className="leading-relaxed text-muted-foreground">
            Many of our partners come to us with a complete tech pack. Others arrive with a photo, a vintage garment or a
            simple brief. Our studio is set up to support both. A team of designers, technical designers, CAD pattern makers
            and sample sewers works together as a single unit, so design intent is never lost between departments.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            We design specifically for the four categories we manufacture: tops, dresses, shirts and skirts. That focus
            means our designers understand how each construction is sewn, what it costs and how it will perform after
            washing. The result is a collection that looks right in the showroom and runs smoothly on the production line.
          </p>
          <dl className="grid grid-cols-3 gap-6 border-t pt-6">
            {[
              { value: '18', label: 'Designers & pattern makers' },
              { value: '2,000+', label: 'Fabric swatches on file' },
              { value: '7–10', label: 'Days to first proto' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold text-primary">{stat.value}</dd>
                <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-lg bg-muted">
            <Image src="/images/sampling-room.png" alt="Sample room with pattern makers at work" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
            <Image src="/images/detail-tops.png" alt="Pintuck and lace detail on a sample blouse" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
            <Image src="/images/detail-skirts.png" alt="Accordion pleat development on a satin skirt" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading
            eyebrow="Design services"
            title="Everything needed to develop a collection."
            description="Use our studio for a single style or a complete seasonal line. Every service is included in our development process at no separate design fee for production programs."
          />
          <ul className="grid gap-6 md:grid-cols-2">
            {services.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-5 rounded-lg bg-card p-8">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-xl font-bold">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-24 lg:px-8">
        <SectionHeading eyebrow="Development workflow" title="How a new style comes to life." />
        <ol className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-5">
          {workflow.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3 bg-card p-6">
              <span className="font-display text-xs font-semibold uppercase tracking-widest text-accent-foreground">
                Step {index + 1}
              </span>
              <h3 className="font-display text-lg font-bold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className="relative mx-auto aspect-[5/6] w-[94%] overflow-hidden rounded-lg  lg:max-w-[32rem]">
            <Image src="/images/size.webp" alt="Garments shown across Missy, Petite and Plus fit models" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain" />
          </div>
          <div className="flex flex-col gap-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">Inclusive by design</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-balance md:text-4xl">
              Designed for Missy, Petite and Plus from the first sketch.
            </h2>
            <p className="leading-relaxed text-primary-foreground/80">
              Size inclusivity is not an afterthought in our studio. When a new style is sketched, our designers already
              consider how the neckline, waist position, hem length and volume will translate to a shorter frame or a
              fuller figure. Petite and Plus are developed on their own base blocks and fit on their own live models.
            </p>
            <p className="leading-relaxed text-primary-foreground/80">
              That approach produces collections where every customer sees the same design intent, and brands see fewer
              returns, better reviews and stronger sell-through across the full size range.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
