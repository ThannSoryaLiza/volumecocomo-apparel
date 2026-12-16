import type { Metadata } from 'next'
import Image from 'next/image'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { company } from '@/lib/site-data'
import { PageHero } from '@/components/page-hero'
import { InquiryForm } from '@/components/inquiry-form'

export const metadata: Metadata = {
  title: 'Contact & Request a Quote',
  description: 'Contact VolumenCocomo Apparel Inc. to request a quote for women’s tops, dresses, shirts and skirts made in Cambodia.',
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

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-3">
          <InquiryForm />
        </div>
        <aside className="flex flex-col gap-8 lg:col-span-2">
          <div className="flex flex-col gap-6 rounded-lg bg-primary p-8 text-primary-foreground">
            <h2 className="font-display text-2xl font-bold">Get in touch</h2>
            <ul className="flex flex-col gap-5">
              {details.map(({ icon: Icon, label, values, hrefPrefix }) => (
                <li key={label} className="flex gap-4">
                  <Icon className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-primary-foreground/70">{label}</p>
                    <div className="font-medium">
                      {values.map((value) =>
                        hrefPrefix ? (
                          <a key={value} href={`${hrefPrefix}${value}`} className="block hover:underline">
                            {value}
                          </a>
                        ) : (
                          <p key={value}>{value}</p>
                        ),
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image src="/images/factory.jpg" alt="VulomeCocomo factory exterior" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-3 rounded-lg border bg-card p-6">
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
