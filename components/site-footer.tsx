import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { categories, company, navLinks, sizeGroups } from '@/lib/site-data'
import { Logo } from '@/components/logo'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="stitch-border" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-5">
          <Logo inverted />
          <p className="text-sm leading-relaxed text-primary-foreground/75">
            Founded in Phnom Penh in 2006, VolumeCocomo Apparel Inc. is a full-package women’s wear manufacturer specializing in
            knit and woven tops, dresses, shirts, and skirts across Missy, Petite, and Plus Size fit blocks. From in-house design
            and pattern making to production and export logistics, we deliver consistent fit and on-time shipments for
            international brands and major retailers.
          </p>
          <p className="text-xs font-medium tracking-wide text-primary-foreground/60">
            Audited &amp; Certified: WRAP · ILO · C-TPAT · SGS · Bureau Veritas
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-accent">Company</h2>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-primary-foreground/80 hover:text-primary-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-accent">Products</h2>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {categories.filter((category) => category.slug !== 'dresses' && category.slug !== 'shirts').map((category) => (
              <li key={category.slug}>
                <Link href={`/products/${category.slug}`} className="text-primary-foreground/80 hover:text-primary-foreground">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-8 font-display text-sm font-semibold uppercase tracking-widest text-accent">Size</h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-primary-foreground/80">
            {sizeGroups.map((group) => (
              <li key={group.name} className="flex items-baseline justify-between gap-3">
                <span>{group.label}</span>
                <span className="text-xs text-primary-foreground/60">{group.range}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-accent">Contact</h2>
          <ul className="mt-5 flex flex-col gap-4 text-sm text-primary-foreground/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              {company.location}
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                {company.emails.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="block hover:text-primary-foreground">
                    {email}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                {company.phones.map((phone) => (
                  <p key={phone}>{phone}</p>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:justify-between lg:px-8">
          <p>© 2026 {company.name} All rights reserved.</p>
          <p>Made in Cambodia · Shipping worldwide</p>
        </div>
      </div>
    </footer>
  )
}
