import type { Metadata } from 'next'
import Image from 'next/image'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { company } from '@/lib/site-data'
import { PageHero } from '@/components/page-hero'
import { InquiryForm } from '@/components/inquiry-form'

export const metadata: Metadata = {
  title: 'Contact & Request a Quote',
  description: 'Contact VolumeCocomo Apparel Inc. to request a quote for women’s tops, dresses, shirts and skirts made in Cambodia.',
}

const details = [
  { icon: MapPin, label: 'Factory address', values: [company.location] },
  { icon: Mail, label: 'Sales inquiries', values: company.emails, hrefPrefix: 'mailto:' },
  { icon: Phone, label: 'Phone', values: company.phones },
  { icon: Clock, label: 'Office hours', values: [company.hours] },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s talk about your next program."
        description="Tell us about your styles, size groups and quantities. Our merchandising team replies to every inquiry within one business day."
        image="/images/factory1.jpg"
        imageAlt="Packed export cartons ready for shipment"
      />

      <section className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <InquiryForm />
        </div>
        <aside className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-6 rounded-xl bg-primary p-7 text-primary-foreground shadow-lg sm:p-8">
            <div className="flex flex-col gap-2">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                <span className="mr-2.5 inline-block h-0.5 w-6 bg-accent align-middle" aria-hidden="true" />
                Direct contact
              </p>
              <h2 className="font-display text-2xl font-bold">Get in touch</h2>
            </div>
            <ul className="flex flex-col gap-5">
              {details.map(({ icon: Icon, label, values, hrefPrefix }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-primary-foreground/70">{label}</p>
                    <div className="mt-0.5 font-medium text-primary-foreground">
                      {values.map((value) =>
                        hrefPrefix ? (
                          <a
                            key={value}
                            href={`${hrefPrefix}${value}`}
                            className="block break-words transition-colors hover:text-accent hover:underline"
                          >
                            {value}
                          </a>
                        ) : (
                          <p key={value} className="break-words">{value}</p>
                        ),
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-md">
            <Image
              src="/images/factory.jpg"
              alt="VolumeCocomo factory exterior"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6 shadow-sm sm:p-7">
            <span className="h-1 w-10 bg-accent" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold">Visit the factory</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We welcome buyers, product developers and compliance teams for on-site visits. Our team can arrange airport pickup from
              Phnom Penh International Airport and accommodation recommendations nearby.
            </p>
          </div>
        </aside>
      </section>
    </>
  )
}
