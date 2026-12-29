import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CalendarCheck, Handshake, Video } from 'lucide-react'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { getPartnerCards } from '@/lib/partner-data'
import { getPrintDetailHref, printDesigns } from '@/lib/print-data'

export const dynamic = 'force-dynamic'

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

const partnerTypes = [
  'Private label programs for department stores and retail chains',
  'Seasonal collections for independent fashion brands',
  'Size-inclusive lines for Plus and Petite specialists',
  'Repeat basics and core programs with stable re-orders',
  'Start-up and growing brands with development support',
  'Sourcing agents and buying offices',
]

const partnerLogoScale: Record<string, number> = {
  bealls: 1.7,
  'bealls-outlets': 1.7,
  belk: 1.4,
  boscovs: 1.15,
  'huck-finn': 1.1,
  'macys-backstage': 2.2,
  'ross-stores': 1.05,
}

const oneStopSolutions = [
  {
    number: '01',
    title: 'OUR SALES TEAM',
    text: 'Friendly and competent, our seasoned sales division is eager to discuss, analyze and provide service in any of our offices or virtually via our global network.',
  },
  {
    number: '02',
    title: 'DESIGN',
    text: 'Our fully staffed design team—from merchandisers to designers—maintains contemporary libraries of art and silhouettes, all available at no up-front cost for your product development.',
  },
  {
    number: '03',
    title: 'GLOBAL SOURCING',
    text: 'Our global sourcing network of textiles and trim is also available at no up-front cost to our partners.',
  },
  {
    number: '04',
    title: 'MANUFACTURING',
    text: 'Our manufacturing division is fully certified with WRAP, ILO, C-TPAT, SGS, and Bureau Veritas. Currently our manufacturing capabilities stand at 2.5 million units per month.',
  },
  {
    number: '05',
    title: 'DELIVERY',
    text: 'We pride ourselves on timely delivery and our world-wide reach. All delivery deadlines and specifications are rigorously adhered to.',
  },
  {
    number: '06',
    title: 'SPECIALTY',
    text: "Women's fashion is our specialty. We excel in providing rack-ready misses, petite, plus, juniors, and girl's clothing in both knit and woven fabrications.",
  },
  {
    number: '07',
    title: 'OUR PRICE',
    text: 'Our vertically integrated system cuts out middlemen and enables VolumeCocomo to meet strict costing guidelines. Our clients realize the value in providing a direct one-stop source for price-point fashion.',
  },
  {
    number: '08',
    title: 'OUR CLIENTS',
    text: 'Our clients include proven major retailers like AAFES, Ashley Stewart, Avenue, Belk, Bealls Florida, Boscove\'s, Cato, Dressbarn, Fred Meyer, Gordman\'s, Maurices, Meijer, Ricki\'s, Sears, Stage Stores, Stein Mart, Vanity Fair, Walmart, and Wrangler.',
  },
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

export default async function ShowroomPage() {
  const [feature, ...details] = showroomImages
  const partnerCards = await getPartnerCards()

  return (
    <>
      <PageHero
        eyebrow="Showroom & partners"
        title="Experience our collections. Connect with our manufacturing team."
        description="Our Phnom Penh showroom showcases our women's apparel capabilities across tops, dresses, shirts and skirts. Explore garment samples, fabric options, construction details and product development possibilities while working directly with our team to turn design concepts into production-ready collections."
        image="/images/showroom2.jpg"
        imageAlt="VulomeCocomo showroom with rails of women’s tops, dresses, shirts and skirts"
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-8 pt-12 sm:pb-10 sm:pt-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-10 lg:pt-20">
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
      <section className="overflow-hidden border-y border-border bg-secondary/50 py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:px-8">
          <SectionHeading
            eyebrow="Our partners"
            title="Trusted by leading North American and global retailers"
            description="We partner with 40+ active department stores, specialty chains, and retail brands with the majority returning for five or more consecutive seasons."
            align="center"
          />
          <div className="w-full">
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
            <ul
              aria-label="Partner cards"
              className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            >
              {partnerCards.map((partner, index) => {
                const logoScale = partnerLogoScale[partner.key] ?? 1
                const visual = partner.logoSrc ? (
                  <span className="relative block h-full w-full max-w-[140px]">
                    <Image
                      src={partner.logoSrc}
                      alt={`${partner.name} logo`}
                      fill
                      sizes="(min-width: 1024px) 140px, 36vw"
                      className="object-contain transition-transform duration-300 ease-out motion-reduce:transition-none"
                      unoptimized
                      style={{
                        filter: partner.logoMatte ? 'url(#partner-logo-matte)' : undefined,
                        transform: `scale(${logoScale})`,
                      }}
                    />
                  </span>
                ) : (
                  <span className="text-xs font-semibold tracking-wide text-primary sm:text-sm">{partner.name}</span>
                )

                return (
                  <li
                    key={partner.key}
                    className="group rise flex h-20 items-center justify-center overflow-hidden rounded-lg border border-border/80 bg-white px-4 py-2.5 text-center shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md sm:h-24 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {partner.logoSrc && partner.websiteUrl ? (
                      <a
                        href={partner.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${partner.name} official website`}
                        className="flex h-full w-full items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        {visual}
                      </a>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">{visual}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-background pb-24 pt-12 sm:pt-16 lg:pt-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 lg:px-8 ">
          <header className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">
              ONE STOP SOLUTION
            </h2>
            <p className="mt-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              DESIGN TO MANUFACTURE
            </p>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
              VolumeCocomo is your one stop solution for fashion. Our worldwide team can meet and exceed your needs from our offices in New York, Los Angeles, Korea, China, and Cambodia.
            </p>
            <div className="mt-8 h-0.5 w-16 bg-accent" aria-hidden="true" />
          </header>

          <div className="grid gap-5 md:grid-cols-2">
            {oneStopSolutions.map((solution) => (
              <article
                key={solution.number}
                className="group relative min-h-[180px] overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-[transform,border-color,box-shadow] duration-300 md:hover:-translate-y-1 md:hover:scale-[1.015] md:hover:border-primary/40 md:hover:shadow-xl"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-300 md:group-hover:scale-x-100"
                />
                <div className="p-6 transition-transform duration-300 md:group-hover:-translate-y-1 md:p-8">
                  <h3 className="font-display text-base font-bold uppercase tracking-wide">
                    <span className="mr-2 text-primary">{solution.number} /</span>
                    {solution.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{solution.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <h2 className="font-display text-xl font-bold uppercase tracking-[0.16em] sm:text-2xl md:text-3xl">
                TEXTILE &amp; PRINT ARCHIVE
              </h2>
              <Link
                href="/print"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/20 bg-card px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground sm:text-sm"
              >
                View All
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {printDesigns.slice(0, 4).map((print) => (
                <Link
                  key={`${print.printId}-${print.color}`}
                  href={getPrintDetailHref(print)}
                  aria-label={`View print ${print.printId} details`}
                  className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <Image
                    src={print.image}
                    alt={print.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full border border-border/80 bg-background/90 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-foreground shadow-xs backdrop-blur-xs">
                    {print.printId}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 flex size-7 translate-y-1.5 items-center justify-center rounded-full bg-background/95 text-foreground opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
