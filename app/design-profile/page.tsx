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
        image="/images/design-studio.png"
        imageAlt="Designer sketching dress concepts with fabric swatches in the VolumeCocomo studio"
      />

      <section className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-px border-b border-border bg-border sm:grid-cols-2 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-px bg-border sm:col-span-2 lg:col-span-2 lg:grid-cols-1 lg:grid-rows-2 lg:min-h-[30rem]">
            <figure className="relative aspect-[4/5] overflow-hidden bg-muted lg:aspect-auto lg:min-h-0">
              <Image
                src="/images/tops8.jpg"
                alt="Model wearing a black and white geometric sleeveless top"
                fill
                sizes="(min-width: 1024px) 15vw, (min-width: 640px) 25vw, 50vw"
                className="object-cover object-top"
              />
            </figure>
            <figure className="relative aspect-[4/5] overflow-hidden bg-muted lg:aspect-auto lg:min-h-0">
              <Image
                src="/images/tops9.jpg"
                alt="Model wearing a multicolor chevron blouse"
                fill
                sizes="(min-width: 1024px) 15vw, (min-width: 640px) 25vw, 50vw"
                className="object-cover object-top"
              />
            </figure>
          </div>

          <article className="flex flex-col items-start justify-center gap-5 bg-background p-6 sm:col-span-2 sm:p-8 lg:col-span-10 lg:p-12">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">Designed around your brief</p>
            <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Many partners come to us with a complete tech pack. Others bring a photo, a vintage garment or a simple
                brief. Our designers, technical designers, CAD pattern makers and sample sewers work as one team, keeping
                design intent clear from concept through sampling.
              </p>
              <p>
                We develop tops, dresses, shirts and skirts with an understanding of how each construction is sewn, what it
                costs and how it performs after washing. Fabric, color, print and trims are reviewed alongside fit and
                finishing, helping each style move smoothly from showroom to production line.
              </p>
            </div>
            <dl className="grid w-full max-w-3xl grid-cols-3 gap-4 border-t border-border pt-5">
              {[
                { value: '18', label: 'Designers & pattern makers' },
                { value: '2,000+', label: 'Fabric swatches on file' },
                { value: '7–10', label: 'Days to first proto' },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl font-bold text-primary sm:text-3xl">{stat.value}</dd>
                  <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>

        <div className="grid grid-cols-2 gap-px border-b border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
          {garmentGallery.map((garment) => (
            <figure key={garment.image} className="relative aspect-[4/5] overflow-hidden bg-muted">
              <Image
                src={garment.image}
                alt={garment.alt}
                fill
                sizes="(min-width: 1024px) 15vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover object-top"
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
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image src="/images/size-range.png" alt="Garments shown across Missy, Petite and Plus fit models" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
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
