import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CtaBand() {
  return (
    <section className="py-20">
      <div className="relative isolate w-full overflow-hidden bg-primary text-primary-foreground">
        <Image
          src="/images/fabric-warehouse.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-25"
        />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-16 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">Start a program</p>
            <h2 className="font-display text-xl font-bold leading-tight tracking-tight text-balance sm:text-2xl lg:text-3xl">
              Send us your tech pack. We will return a
              <br className="hidden lg:block" />
              {' '}costed sample plan within three working days.
            </h2>
            <p className="leading-relaxed text-primary-foreground/80">
              Ready to bring your next women's wear collection to life? Share your tech packs, 
              reference samples or target price points with our team. We will review your styles 
              and return a transparent costing breakdown, fabric and trim options and a tailored 
              proto-to-production timeline with no middlemen and direct support from our New York, 
              Los Angeles and Phnom Penh teams.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Request a Quote <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/capabilities"
              className="inline-flex items-center justify-center rounded-md border border-primary-foreground/30 px-6 py-3.5 font-semibold hover:bg-primary-foreground/10"
            >
              View Capabilities
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
