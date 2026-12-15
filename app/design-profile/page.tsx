import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { DesignGallery } from '@/components/design-gallery'

export const metadata: Metadata = {
  title: 'Design Profile',
  description:
    'The VolumeCocomo design and development studio: trend research, CAD pattern making, fabric sourcing and fit development for Missy, Petite and Plus.',
}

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
        image="/images/DP.webp"
        imageAlt="Garment workers sewing apparel on the production floor"
      />

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(14rem,0.6fr)] lg:items-center lg:px-8">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Our company" title="Fashion insight, thoughtful sourcing, and dependable quality." />
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Designers and merchandisers travel to Europe and Asia throughout the year to find the latest fashions and
              spot the newest trends.
            </p>
            <p>
              We offer an extensive sourcing network which delivers to you a cost effective, quality conscious and
              on-time product.
            </p>
            <p>
              VolumeCocomo will work with your tech pack, your design team and/or create new products to generate the
              items you need your buyers. We create exclusive and focused product essentially acting as an extension of
              your business.
            </p>
            <p>
              With an extremely large and diverse clientele we are able to offer research and analysis to spot trends
              nationally and within each market.
            </p>
            <p>
              All fabrics and trims are tested to meet governmental standards. All factories are routinely evaluated to
              ensure quality, efficiency, and compliance.
            </p>
          </div>
        </div>
        <div className="mx-auto grid w-[94%] grid-cols-2 gap-4 lg:mx-0 lg:w-full">
          <figure className="relative aspect-[5/6] overflow-hidden rounded-lg border bg-white">
            <Image
              src="/images/1_0005.webp"
              alt="Printed dress sample on a mannequin"
              fill
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="object-contain"
            />
          </figure>
          <figure className="relative aspect-[5/6] overflow-hidden rounded-lg border bg-white">
            <Image
              src="/images/254193_0001.webp"
              alt="Blue sleeveless top sample on a mannequin"
              fill
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="object-contain"
            />
          </figure>
        </div>
      </section>

      <DesignGallery categories={garmentCategories} />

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
          <div className="relative mx-auto aspect-[5/6] w-[94%] overflow-hidden rounded-lg bg-white lg:max-w-[32rem]">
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
