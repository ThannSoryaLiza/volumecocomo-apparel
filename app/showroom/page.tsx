import type { Metadata } from 'next'
import Image from 'next/image'
import { CalendarCheck, Handshake, Video } from 'lucide-react'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'Showroom & Partners',
  description:
    'Visit the VulomeCocomo showroom in Phnom Penh and learn how we partner with brands and retailers across North America, Europe, Australia and Japan.',
}

const showroomImages = [
  {
    src: '/images/showroom1.jpg',
    alt: 'Sunlit VulomeCocomo showroom with clothing rails and a warm wood floor',
  },
  {
    src: 'images/showroom2.jpg',
    alt: 'Designer working with garments, fabric swatches and sketches in the studio',
  },
  {
    src: '/images/showroom3.jpg',
    alt: 'Garment samples arranged in the sampling room',
  },
  {
    src: '/images/showroom4.jpg',
    alt: 'Fabric rolls and materials selected for the collection',
  },
]

const partnerLogos = [
  { name: 'ILO Qualified Facility', logoSrc: '/images/partners1.jpg' },
  { name: 'Global WinFashion', logoSrc: '/images/partners2.jpg' },
  { name: 'CFT Certified Member', logoSrc: '/images/partners3.jpg' },
  { name: 'Belk', logoSrc: '/images/partners4.jpg' },
  { name: 'Bealls', logoSrc: '/images/partners5.jpg' },
  { name: "Bosco's", logoSrc: '/images/partners6.jpg' },
  { name: 'Cato', logoSrc: '/images/partners7.jpg' },
  { name: 'Fred Meyer', logoSrc: '/images/partners8.jpg' },
  { name: 'Gordmans', logoSrc: '/images/partners9.jpg' },
  { name: "Laura's", logoSrc: '/images/partners10.jpg' },
  { name: 'Maurices', logoSrc: '/images/partners11.jpg' },
  { name: 'Meijer', logoSrc: '/images/partners12.jpg' },
  { name: "Ricki's", logoSrc: '/images/partners13.jpg' },
  { name: 'AAFES', logoSrc: '/images/partners14.jpg' },
]

const partnerTypes = [
  'Private label programs for department stores and retail chains',
  'Seasonal collections for independent fashion brands',
  'Size-inclusive lines for Plus and Petite specialists',
  'Repeat basics and core programs with stable re-orders',
  'Start-up and growing brands with development support',
  'Sourcing agents and buying offices',
]

const visitOptions = [
  {
    icon: CalendarCheck,
    title: 'In-person visit',
    text: 'Tour the showroom, design studio and production floor, review current samples and meet the merchandising team in Phnom Penh.',
  },
  {
    icon: Video,
    title: 'Virtual showroom',
    text: 'A live video walkthrough of current collections and production lines, scheduled in your time zone, with samples couriered afterwards.',
  },
  {
    icon: Handshake,
    title: 'Trade fair meetings',
    text: 'Meet our team at international apparel sourcing fairs in Paris, Las Vegas, New York and Tokyo throughout the year.',
  },
]

export default function ShowroomPage() {
  const [feature, ...details] = showroomImages

  return (
    <>
      <PageHero
        eyebrow="Showroom & partners"
        title="See the collection. Meet the people behind it."
        description="Our Phnom Penh showroom presents the full range of tops, dresses, shirts and skirts we develop and manufacture. It is where partnerships begin, and where long-term brand relationships continue to grow season after season."
        image="/images/showroom2.jpg"
        imageAlt="VulomeCocomo showroom with rails of women’s tops, dresses, shirts and skirts"
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative aspect-auto overflow-hidden rounded-lg bg-muted sm:aspect-[4/3]">
          <div className="grid grid-cols-1 gap-2.5 sm:h-full sm:grid-cols-12">
            <div className="relative aspect-[4/3] min-h-0 overflow-hidden sm:col-span-8 sm:h-full sm:aspect-auto">
              <Image
                src={feature.src}
                alt={feature.alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-2.5 sm:col-span-4 sm:flex sm:h-full sm:flex-col">
              {details.map((image) => (
                <div key={image.src} className="relative aspect-square min-h-0 flex-1 overflow-hidden sm:aspect-auto">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 17vw, (min-width: 640px) 16vw, 33vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="The showroom" title="Over 600 current samples, merchandised by category." />
          <p className="leading-relaxed text-muted-foreground">
            The showroom is organized by category and size group so buyers can compare construction, fabric and fit side by
            side. Each rail tells a color and fabric story for the upcoming season, with Missy, Petite and Plus versions
            displayed together to show how our grading keeps the design consistent.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Every sample carries a tag with its fabric composition, indicative FOB price, minimum order and lead time, so
            you can build a line plan during your visit. Our merchandisers can adapt any sample to your brand with new
            fabrics, colors, trims or fit changes.
          </p>
        </div>
      </section>
      <section className="overflow-hidden bg-white py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading
            eyebrow="Our partners"
            title="Trusted by brands in four major markets."
            description="We work with more than 40 active brand and retail partners. Most have worked with us for over five seasons."
            align="center"
          />
          <div className="w-full overflow-hidden" aria-label="Partner logos">
            <svg aria-hidden="true" className="absolute h-0 w-0" focusable="false">
              <defs>
                <filter id="partner-logo-matte" colorInterpolationFilters="sRGB">
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.329 1.108 0.112 0 -0.55"
                  />
                </filter>
              </defs>
            </svg>
            <div className="partner-marquee-track flex w-max hover:[animation-play-state:paused]">
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  className="flex shrink-0 gap-6 pr-6"
                  aria-hidden={copy === 1}
                >
                  {partnerLogos.map((partner) => (
                    <li
                      key={partner.name}
                      className="flex h-[100px] w-[190px] shrink-0 items-center justify-center rounded-lg border border-border/60 bg-white px-8 shadow-sm sm:w-[210px]"
                    >
                      <div className="relative h-[72px] w-full max-w-[170px]">
                        <Image
                          src={partner.logoSrc}
                          alt={copy === 0 ? partner.name : ''}
                          fill
                          sizes="170px"
                          className="object-contain"
                          style={{ filter: 'url(#partner-logo-matte)' }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* <section className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col gap-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">Who we work with</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-balance md:text-4xl">
              A partnership model that grows with your brand.
            </h2>
            <p className="leading-relaxed text-primary-foreground/80">
              Each partner is assigned a dedicated merchandiser who manages development, costing, production updates and
              shipping in one thread. Weekly work-in-progress reports, photos from the line and transparent timelines mean
              you always know where your order stands.
            </p>
            <blockquote className="mt-4 border-l-2 border-accent pl-6">
              <p className="text-lg leading-relaxed text-pretty">
                {'“Their Plus-size fit development is the best we have seen in the region. Returns on our dress program dropped noticeably in the first season.”'}
              </p>
              <footer className="mt-3 text-sm text-primary-foreground/70">Head of Sourcing, European women’s wear brand</footer>
            </blockquote>
          </div>
          <ul className="flex flex-col gap-3 self-center">
            {partnerTypes.map((type) => (
              <li key={type} className="flex items-center gap-4 rounded-md border border-primary-foreground/15 px-5 py-4">
                <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {type}
              </li>
            ))}
          </ul>
        </div>
      </section> */}

      <CtaBand />
    </>
  )
}
