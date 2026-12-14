import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'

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

const garmentGallery = [
  { image: '/images/tops6.jpg', alt: 'Model wearing a red-and-black chevron blouse' },
  { image: '/images/tops7.jpg', alt: 'Model wearing an embroidered white blouse' },
  { image: '/images/tops10.jpg', alt: 'Model wearing a dark patterned blouse' },
  { image: '/images/tops11.jpg', alt: 'Model wearing a red-to-white ombre blouse' },
  { image: '/images/tops12.jpg', alt: 'Model wearing an orange embroidered blouse' },
  { image: '/images/tops13.jpg', alt: 'Model wearing a green multicolor print blouse' },
]

export default function DesignProfilePage() {
  return (
    <>
      <PageHero
        eyebrow="Design profile"
        title="A design studio inside the factory, built to speed up your season."
        description="Our in-house design and development team turns ideas into production-ready garments. Because designers, pattern makers and sample sewers sit next to the production floor, every design is engineered to be beautiful, wearable and efficient to manufacture."
        image="/images/design-profile.jpg"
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
              src="/images/tops8.jpg"
              alt="Model wearing a black and white geometric sleeveless top"
              fill
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="object-contain"
            />
          </figure>
          <figure className="relative aspect-[5/6] overflow-hidden rounded-lg border bg-white">
            <Image
              src="/images/tops9.jpg"
              alt="Model wearing a multicolor chevron blouse"
              fill
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="object-contain"
            />
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-[94%] max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3">
          {garmentGallery.map((garment) => (
            <figure key={garment.image} className="relative aspect-[5/6] overflow-hidden rounded-lg border bg-white">
              <Image
                src={garment.image}
                alt={garment.alt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 33vw, 50vw"
                className="object-contain"
              />
            </figure>
          ))}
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
          <div className="relative mx-auto aspect-[5/6] w-[94%] overflow-hidden rounded-lg bg-white lg:max-w-[32rem]">
            <Image src="/images/size-range.png" alt="Garments shown across Missy, Petite and Plus fit models" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain" />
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

      <CtaBand fullWidth compactHeading samplePlanDays="three" />
    </>
  )
}
