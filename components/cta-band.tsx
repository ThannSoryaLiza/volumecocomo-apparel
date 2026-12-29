import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CtaBand() {
  return (
    <section className="border-t border-primary-foreground/15">
      <div className="relative isolate w-full overflow-hidden bg-primary text-primary-foreground">
        <Image
          src="/images/fabric-warehouse.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-25"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/90 to-primary/70"
          aria-hidden="true"
        />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-14 sm:px-6 sm:py-16 md:flex-row md:items-end md:justify-between lg:px-8 lg:py-20">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-accent sm:text-sm">
              <span className="mr-3 inline-block h-0.5 w-8 bg-accent align-middle" aria-hidden="true" />
              Start with program
            </p>
            <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-balance sm:text-3xl lg:text-4xl">
              Send your tech pack.
              <br className="hidden lg:block" />
              {' '}Get a cost sample plan in three working days.
            </h2>
            <p className="text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
              Provide your spec sheet, physical reference, or target price. We return a transparent cost breakdown, vetted fabric and trim alternatives and a tailored critical path backed by direct coordination across New York, Los Angeles and Phnom Penh.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:bg-accent/90"
            >
              Request a Quote <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/factory-profile#capabilities"
              className="inline-flex items-center justify-center rounded-md border border-primary-foreground/30 bg-primary-foreground/5 px-6 py-3.5 font-semibold backdrop-blur-sm transition-colors hover:bg-primary-foreground/15"
            >
              View Factory Capabilities
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
