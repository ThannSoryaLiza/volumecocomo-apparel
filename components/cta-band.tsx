import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type CtaBandProps = {
  fullWidth?: boolean
  compactHeading?: boolean
  samplePlanDays?: 'five' | 'three'
}

export function CtaBand({
  fullWidth = false,
  compactHeading = false,
  samplePlanDays = 'five',
}: CtaBandProps) {
  const sectionClassName = fullWidth ? 'py-20' : 'px-5 py-20 lg:px-8'
  const bandClassName = fullWidth
    ? 'relative isolate w-full overflow-hidden bg-primary text-primary-foreground'
    : 'relative isolate mx-auto max-w-7xl overflow-hidden rounded-2xl bg-primary text-primary-foreground'
  const contentClassName = fullWidth
    ? 'mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-16 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8'
    : 'flex flex-col gap-8 px-8 py-16 md:flex-row md:items-end md:justify-between md:px-14'
  const textColumnClassName = compactHeading
    ? 'flex max-w-3xl flex-col gap-4'
    : 'flex max-w-2xl flex-col gap-4'
  const headingClassName = compactHeading
    ? 'font-display text-xl font-bold leading-tight tracking-tight text-balance sm:text-2xl lg:text-3xl'
    : 'font-display text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl'

  return (
    <section className={sectionClassName}>
      <div className={bandClassName}>
        <Image
          src="/images/fabric-warehouse.png"
          alt=""
          fill
          sizes={fullWidth ? '100vw' : '(min-width: 1280px) 1280px, 100vw'}
          className="-z-10 object-cover opacity-25"
        />
        <div className={contentClassName}>
          <div className={textColumnClassName}>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">Start a program</p>
            <h2 className={headingClassName}>
              Send us your tech pack. We will return a
              {compactHeading && <br className="hidden lg:block" />}
              {' '}costed sample plan within {samplePlanDays} working days.
            </h2>
            <p className="leading-relaxed text-primary-foreground/80">
              Whether you are launching a new private label or moving an existing program to Cambodia, our merchandising team will
              review your styles, size groups and target price and recommend the right path to production.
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
